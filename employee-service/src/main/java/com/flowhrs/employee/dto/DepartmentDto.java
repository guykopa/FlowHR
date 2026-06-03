package com.flowhrs.employee.dto;

import java.util.UUID;

public record DepartmentDto(
        UUID id,
        String name,
        String description,
        int employeeCount
) {}
