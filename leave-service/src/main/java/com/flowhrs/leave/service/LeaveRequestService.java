package com.flowhrs.leave.service;

import com.flowhrs.leave.domain.LeaveRequest;
import com.flowhrs.leave.domain.LeaveStatus;
import com.flowhrs.leave.dto.CreateLeaveRequestDto;
import com.flowhrs.leave.dto.LeaveRequestDto;
import com.flowhrs.leave.exception.LeaveRequestNotFoundException;
import com.flowhrs.leave.mapper.LeaveRequestMapper;
import com.flowhrs.leave.repository.LeaveBalanceRepository;
import com.flowhrs.leave.repository.LeaveRequestRepository;
import org.flowable.engine.RuntimeService;
import org.flowable.engine.TaskService;
import org.flowable.task.api.Task;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional
public class LeaveRequestService {

    private final LeaveRequestRepository leaveRequestRepository;
    private final LeaveBalanceRepository leaveBalanceRepository;
    private final LeaveRequestMapper leaveRequestMapper;
    private final RuntimeService runtimeService;
    private final TaskService taskService;

    public LeaveRequestService(
            LeaveRequestRepository leaveRequestRepository,
            LeaveBalanceRepository leaveBalanceRepository,
            LeaveRequestMapper leaveRequestMapper,
            RuntimeService runtimeService,
            TaskService taskService) {
        this.leaveRequestRepository = leaveRequestRepository;
        this.leaveBalanceRepository = leaveBalanceRepository;
        this.leaveRequestMapper = leaveRequestMapper;
        this.runtimeService = runtimeService;
        this.taskService = taskService;
    }

    /**
     * Creates a new leave request and starts the Flowable approval workflow.
     */
    public LeaveRequestDto create(CreateLeaveRequestDto dto) {
        int daysRequested = computeWorkingDays(dto.startDate(), dto.endDate());

        LeaveRequest request = new LeaveRequest();
        request.setEmployeeId(dto.employeeId());
        request.setType(dto.type());
        request.setStartDate(dto.startDate());
        request.setEndDate(dto.endDate());
        request.setDaysRequested(daysRequested);
        request.setReason(dto.reason());

        LeaveRequest saved = leaveRequestRepository.save(request);

        Map<String, Object> variables = new HashMap<>();
        variables.put("leaveRequestId", saved.getId().toString());
        variables.put("employeeId", saved.getEmployeeId().toString());
        variables.put("daysRequested", daysRequested);
        variables.put("leaveType", saved.getType().name());

        org.flowable.engine.runtime.ProcessInstance processInstance =
                runtimeService.startProcessInstanceByKey("leave-approval-process", variables);

        saved.setProcessInstanceId(processInstance.getId());
        leaveRequestRepository.save(saved);

        return leaveRequestMapper.toDto(saved);
    }

    /**
     * Retrieves a leave request by its ID.
     */
    @Transactional(readOnly = true)
    public LeaveRequestDto findById(UUID id) {
        LeaveRequest request = leaveRequestRepository.findById(id)
                .orElseThrow(() -> new LeaveRequestNotFoundException(
                        "Leave request not found with id: " + id));
        return leaveRequestMapper.toDto(request);
    }

    @Transactional(readOnly = true)
    public List<LeaveRequestDto> findAll() {
        return leaveRequestRepository.findAll().stream()
                .map(leaveRequestMapper::toDto)
                .collect(Collectors.toList());
    }

    /**
     * Returns all requests currently awaiting manager or HR approval.
     */
    @Transactional(readOnly = true)
    public List<LeaveRequestDto> findPending() {
        return leaveRequestRepository
                .findByStatusIn(List.of(
                        LeaveStatus.PENDING_MANAGER_APPROVAL,
                        LeaveStatus.PENDING_HR_VALIDATION))
                .stream()
                .map(leaveRequestMapper::toDto)
                .collect(Collectors.toList());
    }

    /**
     * Approves the first active task on the given leave request's process.
     */
    public LeaveRequestDto approve(UUID id, String comment) {
        LeaveRequest request = leaveRequestRepository.findById(id)
                .orElseThrow(() -> new LeaveRequestNotFoundException(
                        "Leave request not found with id: " + id));

        Task task = getActiveTask(request.getProcessInstanceId());

        Map<String, Object> variables = new HashMap<>();
        variables.put("approved", true);
        if (comment != null) {
            variables.put("comment", comment);
        }

        taskService.complete(task.getId(), variables);

        // Advance status based on current step
        if (request.getStatus() == LeaveStatus.PENDING_MANAGER_APPROVAL) {
            request.setStatus(LeaveStatus.PENDING_HR_VALIDATION);
        } else {
            request.setStatus(LeaveStatus.APPROVED);
        }

        return leaveRequestMapper.toDto(leaveRequestRepository.save(request));
    }

    /**
     * Rejects the first active task on the given leave request's process.
     */
    public LeaveRequestDto reject(UUID id, String reason) {
        LeaveRequest request = leaveRequestRepository.findById(id)
                .orElseThrow(() -> new LeaveRequestNotFoundException(
                        "Leave request not found with id: " + id));

        Task task = getActiveTask(request.getProcessInstanceId());

        Map<String, Object> variables = new HashMap<>();
        variables.put("approved", false);
        if (reason != null) {
            variables.put("comment", reason);
        }

        taskService.complete(task.getId(), variables);

        request.setRejectionReason(reason);
        request.setStatus(LeaveStatus.REJECTED);

        return leaveRequestMapper.toDto(leaveRequestRepository.save(request));
    }

    // --------------- helpers ---------------

    private Task getActiveTask(String processInstanceId) {
        return taskService.createTaskQuery()
                .processInstanceId(processInstanceId)
                .singleResult();
    }

    /**
     * Counts working days (Mon-Fri) between startDate and endDate, inclusive.
     */
    private int computeWorkingDays(LocalDate start, LocalDate end) {
        int workingDays = 0;
        LocalDate current = start;
        while (!current.isAfter(end)) {
            DayOfWeek day = current.getDayOfWeek();
            if (day != DayOfWeek.SATURDAY && day != DayOfWeek.SUNDAY) {
                workingDays++;
            }
            current = current.plusDays(1);
        }
        return Math.max(workingDays, 1);
    }
}
