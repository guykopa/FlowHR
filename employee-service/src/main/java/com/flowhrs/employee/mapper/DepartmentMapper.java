package com.flowhrs.employee.mapper;

import com.flowhrs.employee.domain.Department;
import com.flowhrs.employee.dto.DepartmentDto;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface DepartmentMapper {

    @Mapping(expression = "java(department.getEmployees().size())", target = "employeeCount")
    DepartmentDto toDto(Department department);
}
