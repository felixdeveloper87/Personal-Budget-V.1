package com.felixdeveloper.personalbudget.mapper;

import com.felixdeveloper.personalbudget.dto.GoalsResponseDTO;
import com.felixdeveloper.personalbudget.model.Goals;

public class GoalsMapper {

    public static GoalsResponseDTO toResponseDTO(Goals goals) {
        return new GoalsResponseDTO(
                goals.getId(),
                goals.getName(),
                goals.getDescription(),
                goals.getTargetAmount(),
                goals.getCurrentAmount(),
                goals.getTargetDate(),
                goals.getCreatedDate(),
                goals.isCompleted(),
                goals.getUser() != null ? goals.getUser().getId() : null,
                goals.getProgressPercentage()
        );
    }
}