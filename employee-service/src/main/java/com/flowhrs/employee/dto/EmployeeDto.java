package com.flowhrs.employee.dto;

import java.io.Serializable;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

public record EmployeeDto(
        UUID id,
        String firstName,
        String lastName,
        String email,
        String phoneNumber,
        LocalDate hireDate,
        boolean active,
        UUID departmentId,
        String departmentName,
        LocalDateTime createdAt
) implements Serializable {}
