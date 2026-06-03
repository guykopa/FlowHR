package com.flowhrs.leave.controller;

import com.flowhrs.leave.dto.ApproveRejectRequest;
import com.flowhrs.leave.dto.CreateLeaveRequestDto;
import com.flowhrs.leave.dto.LeaveRequestDto;
import com.flowhrs.leave.service.LeaveRequestService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/leave-requests")
@Validated
public class LeaveRequestController {

    private final LeaveRequestService leaveRequestService;

    public LeaveRequestController(LeaveRequestService leaveRequestService) {
        this.leaveRequestService = leaveRequestService;
    }

    @GetMapping
    public ResponseEntity<List<LeaveRequestDto>> findAll() {
        return ResponseEntity.ok(leaveRequestService.findAll());
    }

    @PostMapping
    public ResponseEntity<LeaveRequestDto> create(@Valid @RequestBody CreateLeaveRequestDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(leaveRequestService.create(dto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<LeaveRequestDto> findById(@PathVariable UUID id) {
        return ResponseEntity.ok(leaveRequestService.findById(id));
    }

    @GetMapping("/pending")
    public ResponseEntity<List<LeaveRequestDto>> findPending() {
        return ResponseEntity.ok(leaveRequestService.findPending());
    }

    @PostMapping("/{id}/approve")
    public ResponseEntity<LeaveRequestDto> approve(
            @PathVariable UUID id,
            @RequestBody ApproveRejectRequest request) {
        return ResponseEntity.ok(leaveRequestService.approve(id, request.comment()));
    }

    @PostMapping("/{id}/reject")
    public ResponseEntity<LeaveRequestDto> reject(
            @PathVariable UUID id,
            @RequestBody ApproveRejectRequest request) {
        return ResponseEntity.ok(leaveRequestService.reject(id, request.comment()));
    }
}
