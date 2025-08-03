package com.felixdeveloper.personalbudget.controller;

import com.felixdeveloper.personalbudget.dto.GoalsRequestDTO;
import com.felixdeveloper.personalbudget.dto.GoalsResponseDTO;
import com.felixdeveloper.personalbudget.service.GoalsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/goals")
public class GoalsController {

    private final GoalsService goalsService;

    public GoalsController(GoalsService goalsService) {
        this.goalsService = goalsService;
    }

    @PostMapping
    public ResponseEntity<GoalsResponseDTO> createGoal(@RequestBody GoalsRequestDTO dto) {
        GoalsResponseDTO savedGoal = goalsService.createGoal(dto);
        return ResponseEntity.status(201).body(savedGoal);
    }

    @GetMapping
    public ResponseEntity<List<GoalsResponseDTO>> getAllGoals() {
        List<GoalsResponseDTO> goals = goalsService.getAllGoalsForCurrentUser();
        return ResponseEntity.ok(goals);
    }

    @GetMapping("/completed")
    public ResponseEntity<List<GoalsResponseDTO>> getCompletedGoals() {
        List<GoalsResponseDTO> goals = goalsService.getGoalsByStatus(true);
        return ResponseEntity.ok(goals);
    }

    @GetMapping("/active")
    public ResponseEntity<List<GoalsResponseDTO>> getActiveGoals() {
        List<GoalsResponseDTO> goals = goalsService.getGoalsByStatus(false);
        return ResponseEntity.ok(goals);
    }

    @PutMapping("/{id}")
    public ResponseEntity<GoalsResponseDTO> updateGoal(@PathVariable Long id, @RequestBody GoalsRequestDTO dto) {
        try {
            GoalsResponseDTO updatedGoal = goalsService.updateGoal(id, dto);
            return ResponseEntity.ok(updatedGoal);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    @PatchMapping("/{id}/progress")
    public ResponseEntity<GoalsResponseDTO> updateGoalProgress(@PathVariable Long id, @RequestBody BigDecimal amount) {
        try {
            GoalsResponseDTO updatedGoal = goalsService.updateGoalProgress(id, amount);
            return ResponseEntity.ok(updatedGoal);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteGoal(@PathVariable Long id) {
        try {
            goalsService.deleteGoal(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Failed to delete goal: " + e.getMessage());
        }
    }
}