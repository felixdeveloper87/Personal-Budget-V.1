package com.felixdeveloper.personalbudget.service;

import com.felixdeveloper.personalbudget.exceptions.AccountNotFoundException;
import com.felixdeveloper.personalbudget.mapper.BankAccountMapper;
import com.felixdeveloper.personalbudget.model.BankAccount;
import com.felixdeveloper.personalbudget.model.User;
import com.felixdeveloper.personalbudget.repository.BankAccountRepository;
import com.felixdeveloper.personalbudget.repository.ExpenseRepository;
import com.felixdeveloper.personalbudget.repository.IncomeRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.core.context.SecurityContextHolder;
import com.felixdeveloper.personalbudget.exceptions.UnauthorizedAccessException;
import com.felixdeveloper.personalbudget.dto.BankAccountResponseDTO;
import org.springframework.transaction.annotation.Transactional;




import java.math.BigDecimal;
import java.util.List;

@Service
public class BankAccountService {

    private final BankAccountRepository accountRepo;
    private final UserService userService;
    private final IncomeRepository incomeRepository;
    private final ExpenseRepository expenseRepository;

    private final BankAccountRepository bankAccountRepository;

    public BankAccountService(
            BankAccountRepository accountRepo,
            UserService userService,
            IncomeRepository incomeRepository,
            ExpenseRepository expenseRepository, BankAccountRepository bankAccountRepository
    ) {
        this.accountRepo = accountRepo;
        this.userService = userService;
        this.incomeRepository = incomeRepository;
        this.expenseRepository = expenseRepository;
        this.bankAccountRepository = bankAccountRepository;
    }

    public BankAccountResponseDTO createAccount(String name, BigDecimal balance) {
        User user = getAuthenticatedUser();
        BankAccount account = new BankAccount();
        account.setName(name);
        account.setUser(user);

        BigDecimal initial = balance != null ? balance : BigDecimal.ZERO;
        account.setBalance(initial);
        account.setInitialBalance(initial);

        BankAccount saved = accountRepo.save(account);
        return BankAccountMapper.toResponseDTO(saved);
    }

    public void recalculateBalance(Long accountId) {
        BankAccount account = bankAccountRepository.findById(accountId)
                .orElseThrow(() -> new AccountNotFoundException("Account with ID " + accountId + " not found."));

        BigDecimal totalIncomes = incomeRepository.sumByAccountId(accountId);
        BigDecimal totalExpenses = expenseRepository.sumByAccountId(accountId);
        BigDecimal recalculated = account.getInitialBalance()
                .add(totalIncomes != null ? totalIncomes : BigDecimal.ZERO)
                .subtract(totalExpenses != null ? totalExpenses : BigDecimal.ZERO);

        account.setBalance(recalculated);
        bankAccountRepository.save(account);
    }



    public List<BankAccountResponseDTO> getAllAccountsForAuthenticatedUser() {
        User user = getAuthenticatedUser();
        return accountRepo.findByUser(user).stream()
                .map(BankAccountMapper::toResponseDTO)
                .toList();
    }

    public BankAccountResponseDTO getAccount(Long id) {
        User user = getAuthenticatedUser();

        BankAccount account = accountRepo.findById(id)
                .filter(acc -> acc.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new UnauthorizedAccessException("Account not found or access denied"));

        return BankAccountMapper.toResponseDTO(account);
    }

    public void updateBalance(Long accountId, BigDecimal delta) {
        BankAccount account = getAccountEntity(accountId);
        account.setBalance(account.getBalance().add(delta));
        accountRepo.save(account);
    }
    @Transactional
    public void deleteAccount(Long accountId) {
        BankAccount account = getAccountEntity(accountId);

        incomeRepository.deleteByAccount_Id(accountId);
        expenseRepository.deleteByAccount_Id(accountId);

        accountRepo.delete(account);
    }

    private User getAuthenticatedUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userService.findByUsername(username)
                .orElseThrow(() -> new UnauthorizedAccessException("Authenticated user not found"));
    }

    private BankAccount getAccountEntity(Long id) {
        User user = getAuthenticatedUser();

        return accountRepo.findById(id)
                .filter(acc -> acc.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new UnauthorizedAccessException("Account not found or access denied"));
    }

}
