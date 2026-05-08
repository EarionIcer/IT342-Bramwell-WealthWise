package edu.cit.bramwell.wealthwise.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import edu.cit.bramwell.wealthwise.entity.Transaction;
import edu.cit.bramwell.wealthwise.entity.User;
import edu.cit.bramwell.wealthwise.enums.TransactionCategory;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByUser(User user);
    Optional<Transaction> findByIdAndUser(Long id, User user);

    @Query("""
        SELECT COALESCE(SUM(t.amount),0)
        FROM Transaction t
        WHERE t.user = :user
        AND t.category = :category
        AND t.type = 'EXPENSE'
    """)
    Double getTotalSpentByCategory(
            @Param("user") User user,
            @Param("category") TransactionCategory category
    );
}