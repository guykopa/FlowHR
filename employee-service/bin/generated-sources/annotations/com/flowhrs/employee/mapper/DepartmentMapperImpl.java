package com.flowhrs.employee.mapper;

import com.flowhrs.employee.domain.Department;
import com.flowhrs.employee.dto.DepartmentDto;
import java.util.UUID;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T09:05:37+0200",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class DepartmentMapperImpl implements DepartmentMapper {

    @Override
    public DepartmentDto toDto(Department department) {
        if ( department == null ) {
            return null;
        }

        UUID id = null;
        String name = null;
        String description = null;

        id = department.getId();
        name = department.getName();
        description = department.getDescription();

        int employeeCount = department.getEmployees().size();

        DepartmentDto departmentDto = new DepartmentDto( id, name, description, employeeCount );

        return departmentDto;
    }
}
