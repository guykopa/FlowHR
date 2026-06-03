package com.flowhrs.employee.service;

import com.flowhrs.employee.domain.Employee;
import com.flowhrs.employee.dto.CreateEmployeeRequest;
import com.flowhrs.employee.dto.EmployeeDto;
import com.flowhrs.employee.exception.EmployeeNotFoundException;
import com.flowhrs.employee.mapper.EmployeeMapper;
import com.flowhrs.employee.repository.DepartmentRepository;
import com.flowhrs.employee.repository.EmployeeRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EmployeeServiceTest {

    @Mock
    private EmployeeRepository employeeRepository;

    @Mock
    private DepartmentRepository departmentRepository;

    @Mock
    private EmployeeMapper employeeMapper;

    @InjectMocks
    private EmployeeService employeeService;

    @Test
    void findById_returnsEmployee() {
        UUID id = UUID.randomUUID();
        Employee employee = new Employee();
        EmployeeDto dto = new EmployeeDto(id, "Jane", "Doe", "jane@example.com",
                null, LocalDate.now(), true, null, null, LocalDateTime.now());

        when(employeeRepository.findByIdAndActiveTrue(id)).thenReturn(Optional.of(employee));
        when(employeeMapper.toDto(employee)).thenReturn(dto);

        EmployeeDto result = employeeService.findById(id);

        assertNotNull(result);
        assertEquals(id, result.id());
    }

    @Test
    void findById_throwsNotFound() {
        UUID id = UUID.randomUUID();
        when(employeeRepository.findByIdAndActiveTrue(id)).thenReturn(Optional.empty());

        assertThrows(EmployeeNotFoundException.class, () -> employeeService.findById(id));
    }

    @Test
    void create_persistsAndReturns() {
        CreateEmployeeRequest request = new CreateEmployeeRequest(
                "John", "Smith", "john.smith@example.com", null, LocalDate.now(), null);
        Employee employee = new Employee();
        EmployeeDto dto = new EmployeeDto(UUID.randomUUID(), "John", "Smith",
                "john.smith@example.com", null, LocalDate.now(), true, null, null, LocalDateTime.now());

        when(employeeRepository.existsByEmail(request.email())).thenReturn(false);
        when(employeeMapper.toEntity(request)).thenReturn(employee);
        when(employeeRepository.save(employee)).thenReturn(employee);
        when(employeeMapper.toDto(employee)).thenReturn(dto);

        EmployeeDto result = employeeService.create(request);

        assertNotNull(result);
        verify(employeeRepository).save(employee);
    }

    @Test
    void delete_setsActiveFalse() {
        UUID id = UUID.randomUUID();
        Employee employee = new Employee();
        employee.setActive(true);

        when(employeeRepository.findByIdAndActiveTrue(id)).thenReturn(Optional.of(employee));
        when(employeeRepository.save(any(Employee.class))).thenReturn(employee);

        employeeService.delete(id);

        assertFalse(employee.isActive());
        verify(employeeRepository).save(employee);
    }
}
