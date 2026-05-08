package edu.cit.bramwell.wealthwise.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import edu.cit.bramwell.wealthwise.dto.BudgetResponse;
import edu.cit.bramwell.wealthwise.entity.Budget;
import edu.cit.bramwell.wealthwise.entity.User;
import edu.cit.bramwell.wealthwise.enums.TransactionCategory;
import edu.cit.bramwell.wealthwise.repository.BudgetRepository;
import edu.cit.bramwell.wealthwise.repository.TransactionRepository;

@Service
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final TransactionRepository transactionRepository;

    public BudgetService(
            BudgetRepository budgetRepository,
            TransactionRepository transactionRepository
    ) {
        this.budgetRepository = budgetRepository;
        this.transactionRepository = transactionRepository;
    }

    public List<BudgetResponse> getUserBudgets(User user) {

        List<Budget> budgets = budgetRepository.findByUser(user);

        return budgets.stream().map(budget -> {

            Double currentAmount =
                    transactionRepository.getTotalSpentByCategory(
                            user,
                            budget.getCategory()
                    );

            double percent = 0;

            if (budget.getLimitAmount() > 0) {
                percent = currentAmount / budget.getLimitAmount();
            }

            String status = "SAFE";

            if (percent >= 1.0) {
                status = "OVER_LIMIT";
            } else if (percent >= 0.8) {
                status = "WARNING";
            }

            return BudgetResponse.builder()
                    .id(budget.getId())
                    .category(budget.getCategory())
                    .limitAmount(budget.getLimitAmount())
                    .currentAmount(currentAmount)
                    .percentUsed(percent)
                    .status(status)
                    .build();

        }).collect(Collectors.toList());
    }

    public Budget saveBudget(User user, TransactionCategory category, Double limitAmount) {

        Budget budget = budgetRepository
                .findByUserAndCategory(user, category)
                .orElse(
                        Budget.builder()
                                .user(user)
                                .category(category)
                                .limitAmount(limitAmount)
                                .build()
                );

        budget.setLimitAmount(limitAmount);

        return budgetRepository.save(budget);
    }

    public void deleteBudget(Long id) {
        budgetRepository.deleteById(id);
    }
}