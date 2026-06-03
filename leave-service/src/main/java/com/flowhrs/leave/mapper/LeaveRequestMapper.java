package com.flowhrs.leave.mapper;

import com.flowhrs.leave.domain.LeaveRequest;
import com.flowhrs.leave.dto.LeaveRequestDto;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface LeaveRequestMapper {

    LeaveRequestDto toDto(LeaveRequest request);
}
