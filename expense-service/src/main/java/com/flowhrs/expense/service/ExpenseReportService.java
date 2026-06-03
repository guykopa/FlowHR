package com.flowhrs.expense.service;

import com.flowhrs.expense.domain.ExpenseLine;
import com.flowhrs.expense.domain.ExpenseReport;
import com.flowhrs.expense.domain.ExpenseStatus;
import com.flowhrs.expense.dto.CreateExpenseReportRequest;
import com.flowhrs.expense.dto.ExpenseReportDto;
import com.flowhrs.expense.exception.ExpenseReportNotFoundException;
import com.flowhrs.expense.mapper.ExpenseReportMapper;
import com.flowhrs.expense.repository.ExpenseReportRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class ExpenseReportService {

    private final ExpenseReportRepository repository;
    private final ExpenseReportMapper mapper;

    public ExpenseReportService(ExpenseReportRepository repository, ExpenseReportMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public ExpenseReportDto create(CreateExpenseReportRequest req) {
        ExpenseReport report = new ExpenseReport();
        report.setEmployeeId(req.employeeId());
        report.setTitle(req.title());
        report.setDescription(req.description());
        report.setMonth(req.month());
        report.setYear(req.year());

        List<ExpenseLine> lines = req.lines().stream().map(lineReq -> {
            ExpenseLine line = new ExpenseLine();
            line.setDescription(lineReq.description());
            line.setAmount(lineReq.amount());
            line.setCategory(lineReq.category());
            line.setDate(lineReq.date());
            line.setReport(report);
            return line;
        }).toList();

        report.getLines().addAll(lines);

        BigDecimal totalAmount = lines.stream()
                .map(ExpenseLine::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        report.setTotalAmount(totalAmount);

        ExpenseReport saved = repository.save(report);
        return mapper.toDto(saved);
    }

    @Transactional(readOnly = true)
    public ExpenseReportDto findById(UUID id) {
        ExpenseReport report = repository.findById(id)
                .orElseThrow(() -> new ExpenseReportNotFoundException("Expense report not found: " + id));
        return mapper.toDto(report);
    }

    public ExpenseReportDto submit(UUID id) {
        ExpenseReport report = repository.findById(id)
                .orElseThrow(() -> new ExpenseReportNotFoundException("Expense report not found: " + id));
        report.setStatus(ExpenseStatus.SUBMITTED);
        report.setSubmittedAt(LocalDateTime.now());
        return mapper.toDto(repository.save(report));
    }

    public ExpenseReportDto approve(UUID id) {
        ExpenseReport report = repository.findById(id)
                .orElseThrow(() -> new ExpenseReportNotFoundException("Expense report not found: " + id));
        report.setStatus(ExpenseStatus.APPROVED);
        report.setReviewedAt(LocalDateTime.now());
        return mapper.toDto(repository.save(report));
    }

    public ExpenseReportDto reject(UUID id, String reason) {
        ExpenseReport report = repository.findById(id)
                .orElseThrow(() -> new ExpenseReportNotFoundException("Expense report not found: " + id));
        report.setStatus(ExpenseStatus.REJECTED);
        report.setReviewedAt(LocalDateTime.now());
        return mapper.toDto(repository.save(report));
    }
}
