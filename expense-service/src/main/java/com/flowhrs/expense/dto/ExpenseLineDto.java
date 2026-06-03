package com.flowhrs.expense.dto;

import com.flowhrs.expense.domain.ExpenseCategory;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

public record ExpenseLineDto(
        UUID id,
        String description,
        BigDecimal amount,
        ExpenseCategory category,
        LocalDate date
) {}
