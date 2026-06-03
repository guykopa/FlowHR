package com.flowhrs.expense.repository;

import com.flowhrs.expense.domain.ExpenseReport;
import com.flowhrs.expense.domain.ExpenseStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ExpenseReportRepository extends JpaRepository<ExpenseReport, UUID> {

    List<ExpenseReport> findByStatusAndMonthAndYear(ExpenseStatus status, int month, int year);

    List<ExpenseReport> findByEmployeeId(UUID employeeId);
}
