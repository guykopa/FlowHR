package com.flowhrs.expense.service;

import com.flowhrs.expense.domain.ExpenseCategory;
import com.flowhrs.expense.domain.ExpenseReport;
import com.flowhrs.expense.domain.ExpenseStatus;
import com.flowhrs.expense.dto.CreateExpenseLineRequest;
import com.flowhrs.expense.dto.CreateExpenseReportRequest;
import com.flowhrs.expense.dto.ExpenseReportDto;
import com.flowhrs.expense.exception.ExpenseReportNotFoundException;
import com.flowhrs.expense.mapper.ExpenseReportMapper;
import com.flowhrs.expense.repository.ExpenseReportRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ExpenseReportServiceTest {

    @Mock
    private ExpenseReportRepository repository;

    @Mock
    private ExpenseReportMapper mapper;

    @InjectMocks
    private ExpenseReportService service;

    @Test
    void create_shouldSaveReportWithCorrectTotalAmount() {
        CreateExpenseLineRequest line1 = new CreateExpenseLineRequest(
                "Flight ticket", new BigDecimal("350.00"), ExpenseCategory.TRAVEL, LocalDate.now());
        CreateExpenseLineRequest line2 = new CreateExpenseLineRequest(
                "Hotel stay", new BigDecimal("150.00"), ExpenseCategory.ACCOMMODATION, LocalDate.now());

        CreateExpenseReportRequest request = new CreateExpenseReportRequest(
                "Business Trip May", "Conference trip", UUID.randomUUID(), 5, 2025, List.of(line1, line2));

        ExpenseReport savedReport = new ExpenseReport();
        savedReport.setTotalAmount(new BigDecimal("500.00"));

        ExpenseReportDto expectedDto = new ExpenseReportDto(
                UUID.randomUUID(), request.employeeId(), "Business Trip May", "Conference trip",
                new BigDecimal("500.00"), ExpenseStatus.DRAFT, 5, 2025, null, List.of());

        when(repository.save(any(ExpenseReport.class))).thenReturn(savedReport);
        when(mapper.toDto(savedReport)).thenReturn(expectedDto);

        ExpenseReportDto result = service.create(request);

        assertThat(result).isNotNull();
        assertThat(result.totalAmount()).isEqualByComparingTo("500.00");
        verify(repository).save(any(ExpenseReport.class));
    }

    @Test
    void findById_shouldThrowWhenNotFound() {
        UUID id = UUID.randomUUID();
        when(repository.findById(id)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.findById(id))
                .isInstanceOf(ExpenseReportNotFoundException.class)
                .hasMessageContaining(id.toString());
    }

    @Test
    void submit_shouldUpdateStatusToSubmitted() {
        UUID id = UUID.randomUUID();
        ExpenseReport report = new ExpenseReport();
        report.setStatus(ExpenseStatus.DRAFT);

        ExpenseReportDto expectedDto = new ExpenseReportDto(
                id, UUID.randomUUID(), "Test", null, BigDecimal.TEN,
                ExpenseStatus.SUBMITTED, 5, 2025, null, List.of());

        when(repository.findById(id)).thenReturn(Optional.of(report));
        when(repository.save(report)).thenReturn(report);
        when(mapper.toDto(report)).thenReturn(expectedDto);

        ExpenseReportDto result = service.submit(id);

        assertThat(result.status()).isEqualTo(ExpenseStatus.SUBMITTED);
        assertThat(report.getStatus()).isEqualTo(ExpenseStatus.SUBMITTED);
        assertThat(report.getSubmittedAt()).isNotNull();
    }

    @Test
    void approve_shouldUpdateStatusToApproved() {
        UUID id = UUID.randomUUID();
        ExpenseReport report = new ExpenseReport();
        report.setStatus(ExpenseStatus.SUBMITTED);

        ExpenseReportDto expectedDto = new ExpenseReportDto(
                id, UUID.randomUUID(), "Test", null, BigDecimal.TEN,
                ExpenseStatus.APPROVED, 5, 2025, null, List.of());

        when(repository.findById(id)).thenReturn(Optional.of(report));
        when(repository.save(report)).thenReturn(report);
        when(mapper.toDto(report)).thenReturn(expectedDto);

        ExpenseReportDto result = service.approve(id);

        assertThat(result.status()).isEqualTo(ExpenseStatus.APPROVED);
        assertThat(report.getStatus()).isEqualTo(ExpenseStatus.APPROVED);
        assertThat(report.getReviewedAt()).isNotNull();
    }

    @Test
    void reject_shouldUpdateStatusToRejected() {
        UUID id = UUID.randomUUID();
        ExpenseReport report = new ExpenseReport();
        report.setStatus(ExpenseStatus.SUBMITTED);

        ExpenseReportDto expectedDto = new ExpenseReportDto(
                id, UUID.randomUUID(), "Test", null, BigDecimal.TEN,
                ExpenseStatus.REJECTED, 5, 2025, null, List.of());

        when(repository.findById(id)).thenReturn(Optional.of(report));
        when(repository.save(report)).thenReturn(report);
        when(mapper.toDto(report)).thenReturn(expectedDto);

        ExpenseReportDto result = service.reject(id, "Exceeds budget");

        assertThat(result.status()).isEqualTo(ExpenseStatus.REJECTED);
        assertThat(report.getStatus()).isEqualTo(ExpenseStatus.REJECTED);
        assertThat(report.getReviewedAt()).isNotNull();
    }
}
