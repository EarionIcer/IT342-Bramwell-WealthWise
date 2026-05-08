package edu.cit.bramwell.wealthwise.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import edu.cit.bramwell.wealthwise.entity.Budget;
import edu.cit.bramwell.wealthwise.entity.User;
import edu.cit.bramwell.wealthwise.enums.TransactionCategory;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    List<Budget> findByUser(User user);

    Optional<Budget> findByUserAndCategory(User user, TransactionCategory category);
}