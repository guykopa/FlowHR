package com.flowhrs.employee.mapper;

import com.flowhrs.employee.domain.Employee;
import com.flowhrs.employee.dto.CreateEmployeeRequest;
import com.flowhrs.employee.dto.EmployeeDto;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface EmployeeMapper {

    @Mapping(source = "department.id", target = "departmentId")
    @Mapping(source = "department.name", target = "departmentName")
    EmployeeDto toDto(Employee employee);

    Employee toEntity(CreateEmployeeRequest request);
}
