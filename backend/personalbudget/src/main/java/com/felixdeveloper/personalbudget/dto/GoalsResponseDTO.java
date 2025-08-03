package com.felixdeveloper.personalbudget.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class GoalsResponseDTO {
    private Long id;
    private String name;
    private String description;
    private BigDecimal targetAmount;
    private BigDecimal currentAmount;
    private LocalDate targetDate;
    private LocalDate createdDate;
    private boolean isCompleted;
    private Long userId;
    private double progressPercentage;

    public GoalsResponseDTO() {}

    public GoalsResponseDTO(Long id, String name, String description, BigDecimal targetAmount, 
                           BigDecimal currentAmount, LocalDate targetDate, LocalDate createdDate, 
                           boolean isCompleted, Long userId, double progressPercentage) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.targetAmount = targetAmount;
        this.currentAmount = currentAmount;
        this.targetDate = targetDate;
        this.createdDate = createdDate;
        this.isCompleted = isCompleted;
        this.userId = userId;
        this.progressPercentage = progressPercentage;
    }

    // Getters
    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public BigDecimal getTargetAmount() {
        return targetAmount;
    }

    public BigDecimal getCurrentAmount() {
        return currentAmount;
    }

    public LocalDate getTargetDate() {
        return targetDate;
    }

    public LocalDate getCreatedDate() {
        return createdDate;
    }

    public boolean isCompleted() {
        return isCompleted;
    }

    public Long getUserId() {
        return userId;
    }

    public double getProgressPercentage() {
        return progressPercentage;
    }
}