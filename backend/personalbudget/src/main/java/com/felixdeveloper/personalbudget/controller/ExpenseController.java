package com.felixdeveloper.personalbudget.controller;

import com.felixdeveloper.personalbudget.dto.ExpenseRequestDTO;
import com.felixdeveloper.personalbudget.dto.ExpenseResponseDTO;
import com.felixdeveloper.personalbudget.service.ExpenseService;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    @PostMapping
    public ResponseEntity<ExpenseResponseDTO> createExpense(@RequestBody ExpenseRequestDTO dto) {
        ExpenseResponseDTO savedExpense = expenseService.createExpense(dto);
        return ResponseEntity.status(201).body(savedExpense);
    }

    @GetMapping
    public ResponseEntity<List<ExpenseResponseDTO>> getAllExpenses() {
        List<ExpenseResponseDTO> expenses = expenseService.getAllExpenses();
        return ResponseEntity.ok(expenses);
    }

    @GetMapping("/account/{accountId}")
    public ResponseEntity<List<ExpenseResponseDTO>> getExpensesByAccount(@PathVariable Long accountId) {
        List<ExpenseResponseDTO> expenses = expenseService.getExpensesByAccount(accountId);
        return ResponseEntity.ok(expenses);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteExpense(@PathVariable Long id) {
        try {
            expenseService.deleteExpense(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Failed to delete expense: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ExpenseResponseDTO> updateExpense(
            @PathVariable Long id,
            @RequestBody ExpenseRequestDTO dto) {
        try {
            ExpenseResponseDTO updated = expenseService.updateExpense(id, dto);
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException e) {
            // 400 se não encontrar despesa ou conta
            return ResponseEntity.badRequest().body(null);
        } catch (Exception e) {
            // 500 em erro inesperado
            return ResponseEntity.internalServerError().body(null);
        }
    }

}
