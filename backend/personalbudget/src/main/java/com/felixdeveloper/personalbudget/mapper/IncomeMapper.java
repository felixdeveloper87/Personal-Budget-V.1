package com.felixdeveloper.personalbudget.mapper;

import com.felixdeveloper.personalbudget.dto.IncomeResponseDTO;
import com.felixdeveloper.personalbudget.model.Income;

public class IncomeMapper {

    public static IncomeResponseDTO toResponseDTO(Income income) {
        return new IncomeResponseDTO(
                income.getId(),
                income.getSource(),
                income.getAmount(),
                income.getDate(),
                income.getCategory() != null ? income.getCategory().name() : null,
                income.isRecurring(),
                income.getRecurrencePattern(),
                income.getAccount() != null ? income.getAccount().getId() : null
        );
    }
}
