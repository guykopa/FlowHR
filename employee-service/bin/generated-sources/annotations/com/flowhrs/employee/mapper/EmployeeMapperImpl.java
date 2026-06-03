package com.flowhrs.employee.mapper;

import com.flowhrs.employee.domain.Department;
import com.flowhrs.employee.domain.Employee;
import com.flowhrs.employee.dto.CreateEmployeeRequest;
import com.flowhrs.employee.dto.EmployeeDto;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T09:05:38+0200",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class EmployeeMapperImpl implements EmployeeMapper {

    @Override
    public EmployeeDto toDto(Employee employee) {
        if ( employee == null ) {
            return null;
        }

        UUID departmentId = null;
        String departmentName = null;
        UUID id = null;
        String firstName = null;
        String lastName = null;
        String email = null;
        String phoneNumber = null;
        LocalDate hireDate = null;
        boolean active = false;
        LocalDateTime createdAt = null;

        departmentId = employeeDepartmentId( employee );
        departmentName = employeeDepartmentName( employee );
        id = employee.getId();
        firstName = employee.getFirstName();
        lastName = employee.getLastName();
        email = employee.getEmail();
        phoneNumber = employee.getPhoneNumber();
        hireDate = employee.getHireDate();
        active = employee.isActive();
        createdAt = employee.getCreatedAt();

        EmployeeDto employeeDto = new EmployeeDto( id, firstName, lastName, email, phoneNumber, hireDate, active, departmentId, departmentName, createdAt );

        return employeeDto;
    }

    @Override
    public Employee toEntity(CreateEmployeeRequest request) {
        if ( request == null ) {
            return null;
        }

        Employee employee = new Employee();

        employee.setFirstName( request.firstName() );
        employee.setLastName( request.lastName() );
        employee.setEmail( request.email() );
        employee.setPhoneNumber( request.phoneNumber() );
        employee.setHireDate( request.hireDate() );

        return employee;
    }

    private UUID employeeDepartmentId(Employee employee) {
        if ( employee == null ) {
            return null;
        }
        Department department = employee.getDepartment();
        if ( department == null ) {
            return null;
        }
        UUID id = department.getId();
        if ( id == null ) {
            return null;
        }
        return id;
    }

    private String employeeDepartmentName(Employee employee) {
        if ( employee == null ) {
            return null;
        }
        Department department = employee.getDepartment();
        if ( department == null ) {
            return null;
        }
        String name = department.getName();
        if ( name == null ) {
            return null;
        }
        return name;
    }
}
