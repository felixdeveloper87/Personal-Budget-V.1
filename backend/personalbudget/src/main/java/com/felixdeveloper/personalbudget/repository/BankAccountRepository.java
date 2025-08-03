package com.felixdeveloper.personalbudget.repository;

import com.felixdeveloper.personalbudget.model.BankAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import com.felixdeveloper.personalbudget.model.User;

import java.util.List;

public interface BankAccountRepository extends JpaRepository<BankAccount, Long> {
    List<BankAccount> findByUser(User user);
}