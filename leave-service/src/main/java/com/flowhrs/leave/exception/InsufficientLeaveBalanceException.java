package com.flowhrs.leave.exception;

import java.util.UUID;

public class InsufficientLeaveBalanceException extends RuntimeException {

    public InsufficientLeaveBalanceException(UUID employeeId) {
        super("Insufficient leave balance for employee: " + employeeId);
    }

    public InsufficientLeaveBalanceException(String message) {
        super(message);
    }
}
