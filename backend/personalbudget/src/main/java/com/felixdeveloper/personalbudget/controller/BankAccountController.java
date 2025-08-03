package com.felixdeveloper.personalbudget.controller;

import com.felixdeveloper.personalbudget.dto.BankAccountRequestDTO;
import com.felixdeveloper.personalbudget.dto.BankAccountResponseDTO;
import com.felixdeveloper.personalbudget.mapper.BankAccountMapper;
import com.felixdeveloper.personalbudget.model.BankAccount;
import com.felixdeveloper.personalbudget.service.BankAccountService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accounts")
public class BankAccountController {

    private final BankAccountService bankAccountService;

    public BankAccountController(BankAccountService bankAccountService) {
        this.bankAccountService = bankAccountService;
    }

    @GetMapping
    public ResponseEntity<List<BankAccountResponseDTO>> getUserAccounts() {
        List<BankAccountResponseDTO> accounts = bankAccountService.getAllAccountsForAuthenticatedUser();
        return ResponseEntity.ok(accounts);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BankAccountResponseDTO> getAccountById(@PathVariable Long id) {
        BankAccountResponseDTO dto = bankAccountService.getAccount(id);
        return ResponseEntity.ok(dto);
    }

    @PostMapping
    public ResponseEntity<BankAccountResponseDTO> create(@Valid @RequestBody BankAccountRequestDTO request) {
        BankAccountResponseDTO created = bankAccountService.createAccount(request.getName(), request.getBalance());
        return ResponseEntity.status(201).body(created);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAccount(@PathVariable Long id) {
        bankAccountService.deleteAccount(id);
        return ResponseEntity.noContent().build();
    }
}

