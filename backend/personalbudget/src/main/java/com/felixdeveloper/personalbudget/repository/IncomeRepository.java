package com.felixdeveloper.personalbudget.repository;

import com.felixdeveloper.personalbudget.model.Income;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface IncomeRepository extends JpaRepository<Income, Long> {
    @Query("SELECT i FROM Income i JOIN FETCH i.account WHERE i.account.id = :accountId")
    List<Income> findByAccountId(@Param("accountId") Long accountId);

    @Query("SELECT SUM(i.amount) FROM Income i WHERE i.account.id = :accountId")
    BigDecimal sumByAccountId(@Param("accountId") Long accountId);

    @Transactional
    void deleteByAccount_Id(Long accountId);



}
