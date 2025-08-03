// src/main/java/com/felixdeveloper/personalbudget/model/Income.java
package com.felixdeveloper.personalbudget.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "incomes")
public class Income extends Transaction {

    @ManyToOne(optional = false)
    @JoinColumn(name = "account_id", nullable = false)
    private BankAccount account;

    private String source;

    @Enumerated(EnumType.STRING)
    private Category category;

    public Income() {}

    public Income(String source, Category category, BankAccount account) {
        this.source = source;
        this.category = category;
        this.account = account;
    }

    public BankAccount getAccount() {
        return account;
    }

    public void setAccount(BankAccount account) {
        this.account = account;
    }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }
}
