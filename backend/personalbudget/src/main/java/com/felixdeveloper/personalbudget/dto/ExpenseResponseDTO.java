package com.felixdeveloper.personalbudget.dto;

import java.math.BigDecimal;

public class ExpenseResponseDTO {
    public Long id;
    public String description;
    public BigDecimal amount;
    public String date;
    public String category;
    public String paymentMethod;
    public boolean recurring;
    public String recurrencePattern;
    public boolean isFixedExpense;
    public Long accountId;
    public String accountName; // opcional para exibir no front

    public ExpenseResponseDTO() {

    }

    public ExpenseResponseDTO(Long id, String description, BigDecimal amount, String date, String category, String paymentMethod, boolean recurring, String recurrencePattern, boolean isFixedExpense, Long accountId, String accountName) {
        this.id = id;
        this.description = description;
        this.amount = amount;
        this.date = date;
        this.category = category;
        this.paymentMethod = paymentMethod;
        this.recurring = recurring;
        this.recurrencePattern = recurrencePattern;
        this.isFixedExpense = isFixedExpense;
        this.accountId = accountId;
        this.accountName = accountName;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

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

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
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

    public String getAccountName() {
        return accountName;
    }

    public void setAccountName(String accountName) {
        this.accountName = accountName;
    }
}
