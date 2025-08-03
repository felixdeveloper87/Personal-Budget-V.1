package com.felixdeveloper.personalbudget.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class IncomeResponseDTO {
    private Long id;
    private String source;
    private BigDecimal amount;
    private LocalDate date;
    private String category;
    private boolean recurring;
    private String recurrencePattern;
    private Long accountId;

    public IncomeResponseDTO() {

    }
    public IncomeResponseDTO(Long id, String source, BigDecimal amount, LocalDate date, String category,
                             boolean recurring, String recurrencePattern, Long accountId) {
        this.id = id;
        this.source = source;
        this.amount = amount;
        this.date = date;
        this.category = category;
        this.recurring = recurring;
        this.recurrencePattern = recurrencePattern;
        this.accountId = accountId;
    }

    // Getters
    public Long getId() {
        return id;
    }

    public String getSource() {
        return source;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public LocalDate getDate() {
        return date;
    }

    public String getCategory() {
        return category;
    }

    public boolean isRecurring() {
        return recurring;
    }

    public String getRecurrencePattern() {
        return recurrencePattern;
    }

    public Long getAccountId() {
        return accountId;
    }
}
