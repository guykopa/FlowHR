package com.flowhrs.notification.dto;

import com.flowhrs.notification.domain.NotificationType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record CreateNotificationRequest(
        @NotNull UUID recipientId,
        @NotBlank String title,
        @NotBlank String message,
        @NotNull NotificationType type,
        UUID referenceId
) {}
