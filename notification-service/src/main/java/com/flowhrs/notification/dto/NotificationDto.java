package com.flowhrs.notification.dto;

import com.flowhrs.notification.domain.NotificationStatus;
import com.flowhrs.notification.domain.NotificationType;

import java.time.LocalDateTime;
import java.util.UUID;

public record NotificationDto(
        UUID id,
        UUID recipientId,
        String title,
        String message,
        NotificationType type,
        NotificationStatus status,
        UUID referenceId,
        LocalDateTime createdAt,
        LocalDateTime readAt
) {}
