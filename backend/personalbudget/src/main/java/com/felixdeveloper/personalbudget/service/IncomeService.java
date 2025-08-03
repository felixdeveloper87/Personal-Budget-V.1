package com.felixdeveloper.personalbudget.service;

import com.felixdeveloper.personalbudget.dto.IncomeRequestDTO;
import com.felixdeveloper.personalbudget.dto.IncomeResponseDTO;
import com.felixdeveloper.personalbudget.mapper.IncomeMapper;
import com.felixdeveloper.personalbudget.model.*;
import com.felixdeveloper.personalbudget.repository.BankAccountRepository;
import com.felixdeveloper.personalbudget.repository.IncomeRepository;
import com.felixdeveloper.personalbudget.model.Category;
import org.springframework.stereotype.Service;
import com.felixdeveloper.personalbudget.exceptions.AccountNotFoundException;
import com.felixdeveloper.personalbudget.exceptions.IncomeNotFoundException;


import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class IncomeService {

    private final IncomeRepository incomeRepository;
    private final BankAccountRepository bankAccountRepository;

    public IncomeService(IncomeRepository incomeRepository, BankAccountRepository bankAccountRepository) {
        this.incomeRepository = incomeRepository;
        this.bankAccountRepository = bankAccountRepository;
    }

    public IncomeResponseDTO createIncome(IncomeRequestDTO dto) {
        BankAccount account = bankAccountRepository.findById(dto.getAccountId())
                .orElseThrow(() -> new AccountNotFoundException("Bank account not found: " + dto.getAccountId()));

        Income income = new Income();
        income.setSource(dto.getSource());
        income.setAmount(dto.getAmount());
        income.setDate(dto.getDate());
        income.setCategory(Category.valueOf(dto.getCategory()));
        income.setRecurring(dto.isRecurring());
        income.setRecurrencePattern(dto.getRecurrencePattern());
        income.setAccount(account);

        Income savedIncome = incomeRepository.save(income);
        account.setBalance(account.getBalance().add(income.getAmount()));
        bankAccountRepository.save(account);
        return IncomeMapper.toResponseDTO(savedIncome);
    }

    public List<IncomeResponseDTO> getIncomesByAccount(Long accountId) {
        return incomeRepository.findByAccountId(accountId).stream()
                .map(IncomeMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    public List<IncomeResponseDTO> getAllIncomes() {
        return incomeRepository.findAll().stream()
                .map(IncomeMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    public void deleteIncome(Long id) {
        Income income = incomeRepository.findById(id)
                .orElseThrow(() -> new IncomeNotFoundException("Income not found with ID: " + id));

        BankAccount account = income.getAccount();
        account.setBalance(account.getBalance().subtract(income.getAmount()));
        bankAccountRepository.save(account);

        incomeRepository.delete(income);
    }

    public IncomeResponseDTO updateIncome(Long id, IncomeRequestDTO dto) {
        Income income = incomeRepository.findById(id)
                .orElseThrow(() -> new IncomeNotFoundException("Income not found with ID: " + id));

        income.setSource(dto.getSource());
        income.setAmount(dto.getAmount());
        income.setDate(dto.getDate());
        income.setCategory(Category.valueOf(dto.getCategory()));
        income.setRecurring(dto.isRecurring());
        income.setRecurrencePattern(dto.getRecurrencePattern());

        BankAccount account = bankAccountRepository.findById(dto.getAccountId())
                .orElseThrow(() -> new AccountNotFoundException("Bank account not found: " + dto.getAccountId()));
        income.setAccount(account);

        Income updated = incomeRepository.save(income);
        return IncomeMapper.toResponseDTO(updated);
    }


}
