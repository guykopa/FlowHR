package com.flowhrs.expense.controller;

import com.flowhrs.expense.dto.CreateExpenseReportRequest;
import com.flowhrs.expense.dto.ExpenseReportDto;
import com.flowhrs.expense.service.ExpenseReportService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/expense-reports")
@Validated
public class ExpenseReportController {

    private final ExpenseReportService service;

    public ExpenseReportController(ExpenseReportService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<ExpenseReportDto> create(@Valid @RequestBody CreateExpenseReportRequest request) {
        ExpenseReportDto created = service.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ExpenseReportDto> findById(@PathVariable UUID id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<ExpenseReportDto> submit(@PathVariable UUID id) {
        return ResponseEntity.ok(service.submit(id));
    }

    @PostMapping("/{id}/approve")
    public ResponseEntity<ExpenseReportDto> approve(@PathVariable UUID id) {
        return ResponseEntity.ok(service.approve(id));
    }

    @PostMapping("/{id}/reject")
    public ResponseEntity<ExpenseReportDto> reject(@PathVariable UUID id,
                                                    @RequestBody RejectionRequest rejectionRequest) {
        return ResponseEntity.ok(service.reject(id, rejectionRequest.reason()));
    }

    public record RejectionRequest(String reason) {}
}
