package com.flowhrs.leave.mapper;

import com.flowhrs.leave.domain.LeaveRequest;
import com.flowhrs.leave.domain.LeaveStatus;
import com.flowhrs.leave.domain.LeaveType;
import com.flowhrs.leave.dto.LeaveRequestDto;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T09:05:43+0200",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class LeaveRequestMapperImpl implements LeaveRequestMapper {

    @Override
    public LeaveRequestDto toDto(LeaveRequest request) {
        if ( request == null ) {
            return null;
        }

        UUID id = null;
        UUID employeeId = null;
        LeaveType type = null;
        LocalDate startDate = null;
        LocalDate endDate = null;
        int daysRequested = 0;
        String reason = null;
        LeaveStatus status = null;
        String rejectionReason = null;
        LocalDateTime createdAt = null;

        id = request.getId();
        employeeId = request.getEmployeeId();
        type = request.getType();
        startDate = request.getStartDate();
        endDate = request.getEndDate();
        daysRequested = request.getDaysRequested();
        reason = request.getReason();
        status = request.getStatus();
        rejectionReason = request.getRejectionReason();
        createdAt = request.getCreatedAt();

        LeaveRequestDto leaveRequestDto = new LeaveRequestDto( id, employeeId, type, startDate, endDate, daysRequested, reason, status, rejectionReason, createdAt );

        return leaveRequestDto;
    }
}
