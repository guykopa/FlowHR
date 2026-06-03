package com.flowhrs.employee.dto;

import java.util.UUID;

public record UpdateEmployeeRequest(
        String firstName,
        String lastName,
        String phoneNumber,
        UUID departmentId,
        Boolean active
) {}
