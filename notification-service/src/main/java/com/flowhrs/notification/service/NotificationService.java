package com.flowhrs.notification.service;

import com.flowhrs.notification.domain.Notification;
import com.flowhrs.notification.domain.NotificationStatus;
import com.flowhrs.notification.dto.CreateNotificationRequest;
import com.flowhrs.notification.dto.NotificationDto;
import com.flowhrs.notification.exception.NotificationNotFoundException;
import com.flowhrs.notification.mapper.NotificationMapper;
import com.flowhrs.notification.repository.NotificationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class NotificationService {

    private final NotificationRepository repository;
    private final NotificationMapper mapper;

    public NotificationService(NotificationRepository repository, NotificationMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public NotificationDto create(CreateNotificationRequest req) {
        Notification notification = new Notification();
        notification.setRecipientId(req.recipientId());
        notification.setTitle(req.title());
        notification.setMessage(req.message());
        notification.setType(req.type());
        notification.setReferenceId(req.referenceId());

        Notification saved = repository.save(notification);
        return mapper.toDto(saved);
    }

    @Transactional(readOnly = true)
    public List<NotificationDto> findByRecipient(UUID userId) {
        return repository.findByRecipientIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(mapper::toDto)
                .toList();
    }

    public NotificationDto markAsRead(UUID id) {
        Notification notification = repository.findById(id)
                .orElseThrow(() -> new NotificationNotFoundException("Notification not found: " + id));
        notification.setStatus(NotificationStatus.READ);
        notification.setReadAt(LocalDateTime.now());
        return mapper.toDto(repository.save(notification));
    }
}
