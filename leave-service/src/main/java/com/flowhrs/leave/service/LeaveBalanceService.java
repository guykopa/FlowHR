package com.flowhrs.leave.service;

import com.flowhrs.leave.domain.LeaveBalance;
import com.flowhrs.leave.domain.LeaveType;
import com.flowhrs.leave.dto.LeaveBalanceDto;
import com.flowhrs.leave.repository.LeaveBalanceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.UUID;

@Service
@Transactional
public class LeaveBalanceService {

    private final LeaveBalanceRepository leaveBalanceRepository;

    public LeaveBalanceService(LeaveBalanceRepository leaveBalanceRepository) {
        this.leaveBalanceRepository = leaveBalanceRepository;
    }

    /**
     * Find balance for the given employee in the current year.
     * Returns default values if no balance record exists yet.
     */
    public LeaveBalanceDto findByEmployeeId(UUID employeeId) {
        int currentYear = LocalDate.now().getYear();
        return leaveBalanceRepository
                .findByEmployeeIdAndYear(employeeId, currentYear)
                .map(this::toDto)
                .orElseGet(() -> new LeaveBalanceDto(
                        employeeId,
                        25, // annualRemaining = total (no record => nothing used)
                        25,
                        15, // sickRemaining = total
                        15,
                        currentYear
                ));
    }

    /**
     * Returns true if the employee has enough balance for the requested leave type and days.
     */
    public boolean hasEnoughBalance(UUID employeeId, LeaveType type, int days) {
        int currentYear = LocalDate.now().getYear();
        LeaveBalance balance = leaveBalanceRepository
                .findByEmployeeIdAndYear(employeeId, currentYear)
                .orElse(null);

        return switch (type) {
            case ANNUAL -> {
                int total = balance != null ? balance.getAnnualDaysTotal() : 25;
                int used = balance != null ? balance.getAnnualDaysUsed() : 0;
                yield (total - used) >= days;
            }
            case SICK -> {
                int total = balance != null ? balance.getSickDaysTotal() : 15;
                int used = balance != null ? balance.getSickDaysUsed() : 0;
                yield (total - used) >= days;
            }
            // PARENTAL, UNPAID, OTHER are not balance-constrained
            default -> true;
        };
    }

    private LeaveBalanceDto toDto(LeaveBalance balance) {
        return new LeaveBalanceDto(
                balance.getEmployeeId(),
                balance.getAnnualDaysTotal() - balance.getAnnualDaysUsed(),
                balance.getAnnualDaysTotal(),
                balance.getSickDaysTotal() - balance.getSickDaysUsed(),
                balance.getSickDaysTotal(),
                balance.getYear()
        );
    }
}
