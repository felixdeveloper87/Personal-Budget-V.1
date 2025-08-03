package com.felixdeveloper.personalbudget.service;


import com.felixdeveloper.personalbudget.dto.ExpenseRequestDTO;
import com.felixdeveloper.personalbudget.dto.ExpenseResponseDTO;
import com.felixdeveloper.personalbudget.mapper.ExpenseMapper;
import com.felixdeveloper.personalbudget.model.BankAccount;
import com.felixdeveloper.personalbudget.model.Category;
import com.felixdeveloper.personalbudget.model.Expense;
import com.felixdeveloper.personalbudget.model.PaymentMethod;
import com.felixdeveloper.personalbudget.repository.BankAccountRepository;
import com.felixdeveloper.personalbudget.repository.ExpenseRepository;
import org.springframework.stereotype.Service;
import com.felixdeveloper.personalbudget.exceptions.AccountNotFoundException;
import com.felixdeveloper.personalbudget.exceptions.ExpenseNotFoundException;


import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final BankAccountRepository bankAccountRepository;

    public ExpenseService(ExpenseRepository expenseRepository, BankAccountRepository bankAccountRepository) {
        this.expenseRepository = expenseRepository;
        this.bankAccountRepository = bankAccountRepository;
    }

    public ExpenseResponseDTO createExpense(ExpenseRequestDTO dto) {
        BankAccount account = bankAccountRepository.findById(dto.getAccountId())
                .orElseThrow(() -> new AccountNotFoundException("Bank account not found: " + dto.getAccountId()));

        Expense expense = new Expense();
        expense.setDescription(dto.getDescription());
        expense.setAmount(dto.getAmount());
        expense.setDate(dto.getDate());
        expense.setCategory(Category.valueOf(dto.getCategory()));
        expense.setPaymentMethod(PaymentMethod.valueOf(dto.getPaymentMethod()));
        expense.setRecurring(dto.isRecurring());
        expense.setRecurrencePattern(dto.getRecurrencePattern());
        expense.setFixedExpense(dto.isFixedExpense());
        expense.setAccount(account);

        account.setBalance(account.getBalance().subtract(dto.getAmount()));
        bankAccountRepository.save(account);

        Expense saved = expenseRepository.save(expense);
        return ExpenseMapper.toResponseDTO(saved);
    }

    public List<ExpenseResponseDTO> getAllExpenses() {
        return expenseRepository.findAll().stream()
                .map(ExpenseMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    public List<ExpenseResponseDTO> getExpensesByAccount(Long accountId) {
        return expenseRepository.findByAccountId(accountId).stream()
                .map(ExpenseMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    public void deleteExpense(Long id) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ExpenseNotFoundException("Expense not found with ID: " + id));

        BankAccount account = expense.getAccount();
        account.setBalance(account.getBalance().add(expense.getAmount()));
        bankAccountRepository.save(account);

        expenseRepository.delete(expense);
    }

    public ExpenseResponseDTO updateExpense(Long id, ExpenseRequestDTO dto) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ExpenseNotFoundException("Expense not found with ID: " + id));

        BigDecimal oldAmount = expense.getAmount();
        BigDecimal newAmount = dto.getAmount();

        expense.setDescription(dto.getDescription());
        expense.setAmount(newAmount);
        expense.setDate(dto.getDate());
        expense.setCategory(Category.valueOf(dto.getCategory()));
        expense.setPaymentMethod(PaymentMethod.valueOf(dto.getPaymentMethod()));
        expense.setRecurring(dto.isRecurring());
        expense.setRecurrencePattern(dto.getRecurrencePattern());
        expense.setFixedExpense(dto.isFixedExpense());

        BankAccount account = bankAccountRepository.findById(dto.getAccountId())
                .orElseThrow(() -> new AccountNotFoundException("Bank account not found: " + dto.getAccountId()));
        expense.setAccount(account);

        BigDecimal delta = oldAmount.subtract(newAmount);
        account.setBalance(account.getBalance().add(delta));
        bankAccountRepository.save(account);

        Expense saved = expenseRepository.save(expense);
        return ExpenseMapper.toResponseDTO(saved);
    }


}
