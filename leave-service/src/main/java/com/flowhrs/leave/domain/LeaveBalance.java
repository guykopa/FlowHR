package com.flowhrs.leave.domain;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "leave_balances")
public class LeaveBalance {

    @Id
    private UUID id;

    @Column(unique = true, nullable = false)
    private UUID employeeId;

    @Column(nullable = false)
    private int annualDaysTotal = 25;

    @Column(nullable = false)
    private int annualDaysUsed = 0;

    @Column(nullable = false)
    private int sickDaysTotal = 15;

    @Column(nullable = false)
    private int sickDaysUsed = 0;

    @Column(nullable = false)
    private int year;

    @PrePersist
    protected void onCreate() {
        id = UUID.randomUUID();
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UUID getEmployeeId() { return employeeId; }
    public void setEmployeeId(UUID employeeId) { this.employeeId = employeeId; }

    public int getAnnualDaysTotal() { return annualDaysTotal; }
    public void setAnnualDaysTotal(int annualDaysTotal) { this.annualDaysTotal = annualDaysTotal; }

    public int getAnnualDaysUsed() { return annualDaysUsed; }
    public void setAnnualDaysUsed(int annualDaysUsed) { this.annualDaysUsed = annualDaysUsed; }

    public int getSickDaysTotal() { return sickDaysTotal; }
    public void setSickDaysTotal(int sickDaysTotal) { this.sickDaysTotal = sickDaysTotal; }

    public int getSickDaysUsed() { return sickDaysUsed; }
    public void setSickDaysUsed(int sickDaysUsed) { this.sickDaysUsed = sickDaysUsed; }

    public int getYear() { return year; }
    public void setYear(int year) { this.year = year; }
}
