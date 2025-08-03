package com.felixdeveloper.personalbudget.repository;

import com.felixdeveloper.personalbudget.model.Expense;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;

import java.math.BigDecimal;
import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    List<Expense> findByAccountId(Long accountId);
    @Query("SELECT SUM(e.amount) FROM Expense e WHERE e.account.id = :accountId")
    BigDecimal sumByAccountId(@Param("accountId") Long accountId);

    @Transactional
    void deleteByAccount_Id(Long accountId);

}
