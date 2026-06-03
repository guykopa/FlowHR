package com.flowhrs.leave.exception;

public class LeaveRequestNotFoundException extends RuntimeException {

    public LeaveRequestNotFoundException(String message) {
        super(message);
    }

    public LeaveRequestNotFoundException(String message, Throwable cause) {
        super(message, cause);
    }
}
