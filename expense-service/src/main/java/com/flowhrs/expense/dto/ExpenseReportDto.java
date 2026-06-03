package com.flowhrs.expense.dto;

import com.flowhrs.expense.domain.ExpenseStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public record ExpenseReportDto(
        UUID id,
        UUID employeeId,
        String title,
        String description,
        BigDecimal totalAmount,
        ExpenseStatus status,
        int month,
        int year,
        LocalDateTime submittedAt,
        List<ExpenseLineDto> lines
) {}
