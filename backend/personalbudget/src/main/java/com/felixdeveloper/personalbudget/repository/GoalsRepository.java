package com.felixdeveloper.personalbudget.repository;

import com.felixdeveloper.personalbudget.model.Goals;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

public interface GoalsRepository extends JpaRepository<Goals, Long> {
    
    @Query("SELECT g FROM Goals g WHERE g.user.id = :userId")
    List<Goals> findByUserId(@Param("userId") Long userId);
    
    @Query("SELECT g FROM Goals g WHERE g.user.id = :userId AND g.isCompleted = :completed")
    List<Goals> findByUserIdAndCompleted(@Param("userId") Long userId, @Param("completed") boolean completed);
    
    @Query("SELECT COUNT(g) FROM Goals g WHERE g.user.id = :userId AND g.isCompleted = true")
    Long countCompletedGoalsByUserId(@Param("userId") Long userId);
    
    @Transactional
    void deleteByUser_Id(Long userId);
}