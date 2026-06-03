package com.flowhrs.expense.mapper;

import com.flowhrs.expense.domain.ExpenseCategory;
import com.flowhrs.expense.domain.ExpenseLine;
import com.flowhrs.expense.domain.ExpenseReport;
import com.flowhrs.expense.domain.ExpenseStatus;
import com.flowhrs.expense.dto.ExpenseLineDto;
import com.flowhrs.expense.dto.ExpenseReportDto;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T00:30:10+0200",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class ExpenseReportMapperImpl implements ExpenseReportMapper {

    @Override
    public ExpenseReportDto toDto(ExpenseReport report) {
        if ( report == null ) {
            return null;
        }

        UUID id = null;
        UUID employeeId = null;
        String title = null;
        String description = null;
        BigDecimal totalAmount = null;
        ExpenseStatus status = null;
        int month = 0;
        int year = 0;
        LocalDateTime submittedAt = null;
        List<ExpenseLineDto> lines = null;

        id = report.getId();
        employeeId = report.getEmployeeId();
        title = report.getTitle();
        description = report.getDescription();
        totalAmount = report.getTotalAmount();
        status = report.getStatus();
        month = report.getMonth();
        year = report.getYear();
        submittedAt = report.getSubmittedAt();
        lines = expenseLineListToExpenseLineDtoList( report.getLines() );

        ExpenseReportDto expenseReportDto = new ExpenseReportDto( id, employeeId, title, description, totalAmount, status, month, year, submittedAt, lines );

        return expenseReportDto;
    }

    @Override
    public ExpenseLineDto toDto(ExpenseLine line) {
        if ( line == null ) {
            return null;
        }

        UUID id = null;
        String description = null;
        BigDecimal amount = null;
        ExpenseCategory category = null;
        LocalDate date = null;

        id = line.getId();
        description = line.getDescription();
        amount = line.getAmount();
        category = line.getCategory();
        date = line.getDate();

        ExpenseLineDto expenseLineDto = new ExpenseLineDto( id, description, amount, category, date );

        return expenseLineDto;
    }

    protected List<ExpenseLineDto> expenseLineListToExpenseLineDtoList(List<ExpenseLine> list) {
        if ( list == null ) {
            return null;
        }

        List<ExpenseLineDto> list1 = new ArrayList<ExpenseLineDto>( list.size() );
        for ( ExpenseLine expenseLine : list ) {
            list1.add( toDto( expenseLine ) );
        }

        return list1;
    }
}
