package edu.cit.bramwell.wealthwise.features.budgets;

import edu.cit.bramwell.wealthwise.features.transactions.TransactionCategory;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BudgetResponse {

    private Long id;

    private TransactionCategory category;

    private Double limitAmount;

    private Double currentAmount;

    private Double percentUsed;

    private String status;
}