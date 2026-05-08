package edu.cit.bramwell.wealthwise.dto;

import java.time.LocalDate;

import edu.cit.bramwell.wealthwise.enums.TransactionCategory;
import edu.cit.bramwell.wealthwise.enums.TransactionType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TransactionResponse {
    private Long id;
    private TransactionType type;
    private String description;
    private Double amount;
    private TransactionCategory category;
    private LocalDate dateAdded;
}