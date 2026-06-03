package com.flowhrs.leave.service;

import com.flowhrs.leave.mapper.LeaveRequestMapper;
import com.flowhrs.leave.repository.LeaveBalanceRepository;
import com.flowhrs.leave.repository.LeaveRequestRepository;
import org.flowable.engine.RuntimeService;
import org.flowable.engine.TaskService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class LeaveRequestServiceTest {

    @Mock
    private LeaveRequestRepository leaveRequestRepository;

    @Mock
    private LeaveBalanceRepository leaveBalanceRepository;

    @Mock
    private LeaveRequestMapper leaveRequestMapper;

    @Mock
    private RuntimeService runtimeService;

    @Mock
    private TaskService taskService;

    @InjectMocks
    private LeaveRequestService leaveRequestService;

    @Test
    void create_startsWorkflow() {
        // TODO: verify that creating a leave request triggers a Flowable process instance
    }

    @Test
    void findById_throwsWhenNotFound() {
        // TODO: verify that a LeaveRequestNotFoundException is thrown when the ID does not exist
    }

    @Test
    void approve_completesTask() {
        // TODO: verify that approving a request calls taskService.complete with approved=true
    }
}
