package com.felixdeveloper.personalbudget.dto;

import java.math.BigDecimal;

public class BankAccountResponseDTO {

    private Long id;
    private String name;
    private BigDecimal balance;

    public BankAccountResponseDTO(Long id, String name, BigDecimal balance) {
        this.id = id;
        this.name = name;
        this.balance = balance;
    }

    // Getters e setters

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public BigDecimal getBalance() {
        return balance;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setBalance(BigDecimal balance) {
        this.balance = balance;
    }
}
