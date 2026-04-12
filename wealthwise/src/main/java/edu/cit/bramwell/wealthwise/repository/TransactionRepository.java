package edu.cit.bramwell.wealthwise.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import edu.cit.bramwell.wealthwise.entity.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
}
