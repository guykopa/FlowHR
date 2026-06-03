package com.flowhrs.expense.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import java.util.List;
import java.util.UUID;

public record CreateExpenseReportRequest(
        @NotBlank String title,
        String description,
        @NotNull UUID employeeId,
        @Min(1) @Max(12) int month,
        int year,
        @NotEmpty @Valid List<CreateExpenseLineRequest> lines
) {}
