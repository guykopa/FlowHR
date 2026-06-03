package com.flowhrs.expense.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record AccountingEntry(
        UUID reportId,
        UUID employeeId,
        String title,
        BigDecimal totalAmount,
        int month,
        int year
) {}
