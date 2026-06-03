package com.flowhrs.leave.dto;

import java.util.UUID;

public record LeaveBalanceDto(
        UUID employeeId,
        int annualRemaining,
        int annualTotal,
        int sickRemaining,
        int sickTotal,
        int year
) {}
