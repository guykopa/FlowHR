package com.flowhrs.leave.domain;

public enum LeaveStatus {
    PENDING_BALANCE_CHECK,
    PENDING_MANAGER_APPROVAL,
    PENDING_HR_VALIDATION,
    APPROVED,
    REJECTED
}
