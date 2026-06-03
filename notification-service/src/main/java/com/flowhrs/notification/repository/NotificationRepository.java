package com.flowhrs.notification.repository;

import com.flowhrs.notification.domain.Notification;
import com.flowhrs.notification.domain.NotificationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, UUID> {

    List<Notification> findByRecipientIdOrderByCreatedAtDesc(UUID recipientId);

    long countByRecipientIdAndStatus(UUID recipientId, NotificationStatus status);
}
