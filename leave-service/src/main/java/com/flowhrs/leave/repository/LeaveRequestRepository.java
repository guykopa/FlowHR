package com.flowhrs.leave.repository;

import com.flowhrs.leave.domain.LeaveRequest;
import com.flowhrs.leave.domain.LeaveStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, UUID> {

    List<LeaveRequest> findByStatusIn(List<LeaveStatus> statuses);

    List<LeaveRequest> findByEmployeeId(UUID employeeId);
}
