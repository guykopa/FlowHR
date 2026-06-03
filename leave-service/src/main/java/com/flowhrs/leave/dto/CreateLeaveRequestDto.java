package com.flowhrs.leave.dto;

import com.flowhrs.leave.domain.LeaveType;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.UUID;

public record CreateLeaveRequestDto(
        @NotNull UUID employeeId,
        @NotNull LeaveType type,
        @NotNull LocalDate startDate,
        @NotNull LocalDate endDate,
        String reason
) {}
