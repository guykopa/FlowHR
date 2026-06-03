package com.flowhrs.notification.mapper;

import com.flowhrs.notification.domain.Notification;
import com.flowhrs.notification.domain.NotificationStatus;
import com.flowhrs.notification.domain.NotificationType;
import com.flowhrs.notification.dto.NotificationDto;
import java.time.LocalDateTime;
import java.util.UUID;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T00:30:13+0200",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class NotificationMapperImpl implements NotificationMapper {

    @Override
    public NotificationDto toDto(Notification notification) {
        if ( notification == null ) {
            return null;
        }

        UUID id = null;
        UUID recipientId = null;
        String title = null;
        String message = null;
        NotificationType type = null;
        NotificationStatus status = null;
        UUID referenceId = null;
        LocalDateTime createdAt = null;
        LocalDateTime readAt = null;

        id = notification.getId();
        recipientId = notification.getRecipientId();
        title = notification.getTitle();
        message = notification.getMessage();
        type = notification.getType();
        status = notification.getStatus();
        referenceId = notification.getReferenceId();
        createdAt = notification.getCreatedAt();
        readAt = notification.getReadAt();

        NotificationDto notificationDto = new NotificationDto( id, recipientId, title, message, type, status, referenceId, createdAt, readAt );

        return notificationDto;
    }
}
