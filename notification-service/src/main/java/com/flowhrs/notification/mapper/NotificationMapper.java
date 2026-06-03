package com.flowhrs.notification.mapper;

import com.flowhrs.notification.domain.Notification;
import com.flowhrs.notification.dto.NotificationDto;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface NotificationMapper {

    NotificationDto toDto(Notification notification);
}
