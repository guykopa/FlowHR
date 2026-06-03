package com.flowhrs.leave.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Map;
import java.util.UUID;

@Service
public class NotificationClient {

    private static final Logger log = LoggerFactory.getLogger(NotificationClient.class);

    private final WebClient webClient;

    public NotificationClient(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder
                .baseUrl("http://notification-service")
                .build();
    }

    /**
     * Sends a fire-and-forget notification to the notification-service after a leave decision.
     */
    @Async
    public void notifyLeaveDecision(UUID employeeId, UUID leaveRequestId, boolean approved) {
        String type = approved ? "LEAVE_APPROVED" : "LEAVE_REJECTED";
        String title = approved ? "Leave Request Approved" : "Leave Request Rejected";
        String message = approved
                ? "Your leave request has been approved."
                : "Your leave request has been rejected.";

        Map<String, Object> body = Map.of(
                "recipientId", employeeId.toString(),
                "title", title,
                "message", message,
                "type", type,
                "referenceId", leaveRequestId.toString()
        );

        webClient.post()
                .uri("/api/notifications")
                .bodyValue(body)
                .retrieve()
                .toBodilessEntity()
                .onErrorComplete(ex -> {
                    log.warn("Failed to send notification for leaveRequestId={}: {}",
                            leaveRequestId, ex.getMessage());
                    return true;
                })
                .subscribe();
    }
}
