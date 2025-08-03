package com.felixdeveloper.personalbudget.mapper;

import com.felixdeveloper.personalbudget.dto.BankAccountResponseDTO;
import com.felixdeveloper.personalbudget.model.BankAccount;

public class BankAccountMapper {

    public static BankAccountResponseDTO toResponseDTO(BankAccount account) {
        return new BankAccountResponseDTO(
                account.getId(),
                account.getName(),
                account.getBalance()
        );
    }
}
