package com.flowhrs.leave.dto;

import com.flowhrs.leave.domain.LeaveStatus;
import com.flowhrs.leave.domain.LeaveType;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

public record LeaveRequestDto(
        UUID id,
        UUID employeeId,
        LeaveType type,
        LocalDate startDate,
        LocalDate endDate,
        int daysRequested,
        String reason,
        LeaveStatus status,
        String rejectionReason,
        LocalDateTime createdAt
) {}
