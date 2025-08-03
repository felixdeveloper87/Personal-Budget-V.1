package com.felixdeveloper.personalbudget.controller;

import com.felixdeveloper.personalbudget.dto.IncomeRequestDTO;
import com.felixdeveloper.personalbudget.dto.IncomeResponseDTO;
import com.felixdeveloper.personalbudget.service.IncomeService;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/incomes")
public class IncomeController {
    private final IncomeService incomeService;

    public IncomeController(IncomeService incomeService) {
        this.incomeService = incomeService;
    }

    @PostMapping
    public ResponseEntity<IncomeResponseDTO> createIncome(@RequestBody IncomeRequestDTO dto) {
        IncomeResponseDTO savedIncome = incomeService.createIncome(dto);
        return ResponseEntity.status(201).body(savedIncome);
    }

    @GetMapping("/account/{accountId}")
    public ResponseEntity<List<IncomeResponseDTO>> getIncomesByAccount(@PathVariable Long accountId) {
        List<IncomeResponseDTO> incomes = incomeService.getIncomesByAccount(accountId);
        return ResponseEntity.ok(incomes);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteIncome(@PathVariable Long id) {
        try {
            incomeService.deleteIncome(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Failed to delete income: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<IncomeResponseDTO>> getAllIncomes() {
        List<IncomeResponseDTO> incomes = incomeService.getAllIncomes();
        return ResponseEntity.ok(incomes);
    }

    @PutMapping("/{id}")
    public ResponseEntity<IncomeResponseDTO> updateIncome(@PathVariable Long id, @RequestBody IncomeRequestDTO dto) {
        try {
            IncomeResponseDTO updatedIncome = incomeService.updateIncome(id, dto);
            return ResponseEntity.ok(updatedIncome);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(null);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(null);
        }
    }

}
