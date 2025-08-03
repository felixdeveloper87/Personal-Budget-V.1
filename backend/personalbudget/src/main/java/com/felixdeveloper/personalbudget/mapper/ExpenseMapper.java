package com.felixdeveloper.personalbudget.mapper;

import com.felixdeveloper.personalbudget.dto.ExpenseResponseDTO;
import com.felixdeveloper.personalbudget.model.Expense;

public class ExpenseMapper {

    public static ExpenseResponseDTO toResponseDTO(Expense expense) {
        return new ExpenseResponseDTO(
                expense.getId(),
                expense.getDescription(),
                expense.getAmount(),
                expense.getDate().toString(),
                expense.getCategory().name(),
                expense.getPaymentMethod().name(),
                expense.isRecurring(),
                expense.getRecurrencePattern(),
                expense.isFixedExpense(),
                expense.getAccount().getId(),
                expense.getAccount().getName()
        );
    }
}
