package edu.cit.bramwell.wealthwise.entity;

import java.time.LocalDate;

import edu.cit.bramwell.wealthwise.enums.TransactionCategory;
import edu.cit.bramwell.wealthwise.enums.TransactionType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data // generates getters, setters, toString, equals, hashCode
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private TransactionType type; // EXPENSE or INCOME

    private String description;
    private Double amount;

    @Enumerated(EnumType.STRING)
    private TransactionCategory category;

    private LocalDate dateAdded; // stored as LocalDate
}
