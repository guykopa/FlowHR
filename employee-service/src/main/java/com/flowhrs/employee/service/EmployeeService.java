package com.flowhrs.employee.service;

import com.flowhrs.employee.domain.Department;
import com.flowhrs.employee.domain.Employee;
import com.flowhrs.employee.dto.CreateEmployeeRequest;
import com.flowhrs.employee.dto.EmployeeDto;
import com.flowhrs.employee.dto.PagedResponse;
import com.flowhrs.employee.dto.UpdateEmployeeRequest;
import com.flowhrs.employee.exception.DepartmentNotFoundException;
import com.flowhrs.employee.exception.EmployeeNotFoundException;
import com.flowhrs.employee.mapper.EmployeeMapper;
import com.flowhrs.employee.repository.DepartmentRepository;
import com.flowhrs.employee.repository.EmployeeRepository;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final EmployeeMapper employeeMapper;

    public EmployeeService(EmployeeRepository employeeRepository,
                           DepartmentRepository departmentRepository,
                           EmployeeMapper employeeMapper) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
        this.employeeMapper = employeeMapper;
    }

    @Transactional(readOnly = true)
    public PagedResponse<EmployeeDto> findAll(Pageable pageable) {
        Page<Employee> page = employeeRepository.findByActiveTrue(pageable);
        List<EmployeeDto> content = page.getContent().stream()
                .map(employeeMapper::toDto)
                .toList();
        return new PagedResponse<>(
                content,
                page.getNumber(),
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages()
        );
    }

    @Cacheable(value = "employees", key = "#id")
    @Transactional(readOnly = true)
    public EmployeeDto findById(UUID id) {
        Employee employee = employeeRepository.findByIdAndActiveTrue(id)
                .orElseThrow(() -> new EmployeeNotFoundException(id));
        return employeeMapper.toDto(employee);
    }

    public EmployeeDto create(CreateEmployeeRequest req) {
        if (employeeRepository.existsByEmail(req.email())) {
            throw new IllegalArgumentException("An employee with email '" + req.email() + "' already exists");
        }
        Employee employee = employeeMapper.toEntity(req);
        if (req.departmentId() != null) {
            Department department = departmentRepository.findById(req.departmentId())
                    .orElseThrow(() -> new DepartmentNotFoundException(req.departmentId()));
            employee.setDepartment(department);
        }
        Employee saved = employeeRepository.save(employee);
        return employeeMapper.toDto(saved);
    }

    @CacheEvict(value = "employees", key = "#id")
    public EmployeeDto update(UUID id, UpdateEmployeeRequest req) {
        Employee employee = employeeRepository.findByIdAndActiveTrue(id)
                .orElseThrow(() -> new EmployeeNotFoundException(id));
        if (req.firstName() != null) {
            employee.setFirstName(req.firstName());
        }
        if (req.lastName() != null) {
            employee.setLastName(req.lastName());
        }
        if (req.phoneNumber() != null) {
            employee.setPhoneNumber(req.phoneNumber());
        }
        if (req.departmentId() != null) {
            Department department = departmentRepository.findById(req.departmentId())
                    .orElseThrow(() -> new DepartmentNotFoundException(req.departmentId()));
            employee.setDepartment(department);
        }
        if (req.active() != null) {
            employee.setActive(req.active());
        }
        Employee saved = employeeRepository.save(employee);
        return employeeMapper.toDto(saved);
    }

    @CacheEvict(value = "employees", key = "#id")
    public void delete(UUID id) {
        Employee employee = employeeRepository.findByIdAndActiveTrue(id)
                .orElseThrow(() -> new EmployeeNotFoundException(id));
        employee.setActive(false);
        employeeRepository.save(employee);
    }
}
