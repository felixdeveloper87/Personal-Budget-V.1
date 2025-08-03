package com.felixdeveloper.personalbudget.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "expenses")
public class Expense extends Transaction {

    private String description;

    @Enumerated(EnumType.STRING)
    private Category category;

    @Enumerated(EnumType.STRING)
    private PaymentMethod paymentMethod;

    private boolean isFixedExpense;

    public Expense() {}


    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }

    public PaymentMethod getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(PaymentMethod paymentMethod) { this.paymentMethod = paymentMethod; }

    public boolean isFixedExpense() { return isFixedExpense; }
    public void setFixedExpense(boolean fixedExpense) { isFixedExpense = fixedExpense; }
}
