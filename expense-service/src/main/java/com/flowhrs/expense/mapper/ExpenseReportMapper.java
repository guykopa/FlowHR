package com.flowhrs.expense.mapper;

import com.flowhrs.expense.domain.ExpenseLine;
import com.flowhrs.expense.domain.ExpenseReport;
import com.flowhrs.expense.dto.ExpenseLineDto;
import com.flowhrs.expense.dto.ExpenseReportDto;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ExpenseReportMapper {

    ExpenseReportDto toDto(ExpenseReport report);

    ExpenseLineDto toDto(ExpenseLine line);
}
