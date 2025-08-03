package com.felixdeveloper.personalbudget.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.felixdeveloper.personalbudget.util.SmartDateDeserializer;

import java.math.BigDecimal;
import java.time.LocalDate;

public class GoalsRequestDTO {
    private String name;
    private String description;
    private BigDecimal targetAmount;
    private BigDecimal currentAmount;
    
    @JsonDeserialize(using = SmartDateDeserializer.class)
    private LocalDate targetDate;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public BigDecimal getTargetAmount() {
        return targetAmount;
    }

    public void setTargetAmount(BigDecimal targetAmount) {
        this.targetAmount = targetAmount;
    }

    public BigDecimal getCurrentAmount() {
        return currentAmount;
    }

    public void setCurrentAmount(BigDecimal currentAmount) {
        this.currentAmount = currentAmount;
    }

    public LocalDate getTargetDate() {
        return targetDate;
    }

    public void setTargetDate(LocalDate targetDate) {
        this.targetDate = targetDate;
    }
}