package com.felixdeveloper.personalbudget.service;

import com.felixdeveloper.personalbudget.dto.GoalsRequestDTO;
import com.felixdeveloper.personalbudget.dto.GoalsResponseDTO;
import com.felixdeveloper.personalbudget.mapper.GoalsMapper;
import com.felixdeveloper.personalbudget.model.Goals;
import com.felixdeveloper.personalbudget.model.User;
import com.felixdeveloper.personalbudget.repository.GoalsRepository;
import com.felixdeveloper.personalbudget.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class GoalsService {

    private final GoalsRepository goalsRepository;
    private final UserRepository userRepository;

    public GoalsService(GoalsRepository goalsRepository, UserRepository userRepository) {
        this.goalsRepository = goalsRepository;
        this.userRepository = userRepository;
    }

    public GoalsResponseDTO createGoal(GoalsRequestDTO dto) {
        User currentUser = getCurrentUser();
        
        Goals goal = new Goals();
        goal.setName(dto.getName());
        goal.setDescription(dto.getDescription());
        goal.setTargetAmount(dto.getTargetAmount());
        goal.setCurrentAmount(dto.getCurrentAmount() != null ? dto.getCurrentAmount() : BigDecimal.ZERO);
        goal.setTargetDate(dto.getTargetDate());
        goal.setUser(currentUser);

        Goals savedGoal = goalsRepository.save(goal);
        return GoalsMapper.toResponseDTO(savedGoal);
    }

    public List<GoalsResponseDTO> getAllGoalsForCurrentUser() {
        User currentUser = getCurrentUser();
        return goalsRepository.findByUserId(currentUser.getId()).stream()
                .map(GoalsMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    public List<GoalsResponseDTO> getGoalsByStatus(boolean completed) {
        User currentUser = getCurrentUser();
        return goalsRepository.findByUserIdAndCompleted(currentUser.getId(), completed).stream()
                .map(GoalsMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    public GoalsResponseDTO updateGoal(Long id, GoalsRequestDTO dto) {
        Goals goal = goalsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Goal not found with ID: " + id));
        
        // Verificar se o goal pertence ao usuário atual
        User currentUser = getCurrentUser();
        if (!goal.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Unauthorized access to goal");
        }

        goal.setName(dto.getName());
        goal.setDescription(dto.getDescription());
        goal.setTargetAmount(dto.getTargetAmount());
        goal.setCurrentAmount(dto.getCurrentAmount() != null ? dto.getCurrentAmount() : goal.getCurrentAmount());
        goal.setTargetDate(dto.getTargetDate());

        // Verificar se o goal foi completado
        if (goal.getCurrentAmount().compareTo(goal.getTargetAmount()) >= 0) {
            goal.setCompleted(true);
        }

        Goals updatedGoal = goalsRepository.save(goal);
        return GoalsMapper.toResponseDTO(updatedGoal);
    }

    public GoalsResponseDTO updateGoalProgress(Long id, BigDecimal amount) {
        Goals goal = goalsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Goal not found with ID: " + id));
        
        // Verificar se o goal pertence ao usuário atual
        User currentUser = getCurrentUser();
        if (!goal.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Unauthorized access to goal");
        }

        goal.setCurrentAmount(amount);
        
        // Verificar se o goal foi completado
        if (goal.getCurrentAmount().compareTo(goal.getTargetAmount()) >= 0) {
            goal.setCompleted(true);
        }

        Goals updatedGoal = goalsRepository.save(goal);
        return GoalsMapper.toResponseDTO(updatedGoal);
    }

    public void deleteGoal(Long id) {
        Goals goal = goalsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Goal not found with ID: " + id));
        
        // Verificar se o goal pertence ao usuário atual
        User currentUser = getCurrentUser();
        if (!goal.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Unauthorized access to goal");
        }

        goalsRepository.delete(goal);
    }

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}