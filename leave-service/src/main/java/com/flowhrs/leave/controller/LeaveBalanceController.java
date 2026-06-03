package com.flowhrs.leave.controller;

import com.flowhrs.leave.dto.LeaveBalanceDto;
import com.flowhrs.leave.service.LeaveBalanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/leave-balances")
public class LeaveBalanceController {

    private final LeaveBalanceService leaveBalanceService;

    public LeaveBalanceController(LeaveBalanceService leaveBalanceService) {
        this.leaveBalanceService = leaveBalanceService;
    }

    @GetMapping("/{employeeId}")
    public ResponseEntity<LeaveBalanceDto> findByEmployeeId(@PathVariable UUID employeeId) {
        return ResponseEntity.ok(leaveBalanceService.findByEmployeeId(employeeId));
    }
}
