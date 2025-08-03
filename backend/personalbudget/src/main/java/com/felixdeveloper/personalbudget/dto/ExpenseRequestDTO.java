package com.felixdeveloper.personalbudget.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.felixdeveloper.personalbudget.util.SmartDateDeserializer;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public class ExpenseRequestDTO {

    @NotBlank
    private String description;

    @NotNull
    @Positive
    private BigDecimal amount;

    @NotNull
    @JsonDeserialize(using = SmartDateDeserializer.class)
    private LocalDate date;

    @NotBlank
    private String category;

    @NotBlank
    private String paymentMethod;

    private boolean recurring;
    private String recurrencePattern;
    private boolean isFixedExpense;

    @NotNull
    private Long accountId;
    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public boolean isRecurring() {
        return recurring;
    }

    public void setRecurring(boolean recurring) {
        this.recurring = recurring;
    }

    public String getRecurrencePattern() {
        return recurrencePattern;
    }

    public void setRecurrencePattern(String recurrencePattern) {
        this.recurrencePattern = recurrencePattern;
    }

    public boolean isFixedExpense() {
        return isFixedExpense;
    }

    public void setFixedExpense(boolean fixedExpense) {
        isFixedExpense = fixedExpense;
    }

    public Long getAccountId() {
        return accountId;
    }

    public void setAccountId(Long accountId) {
        this.accountId = accountId;
    }
}
