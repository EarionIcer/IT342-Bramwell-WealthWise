package edu.cit.bramwell.wealthwise.features.reports;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import edu.cit.bramwell.wealthwise.features.budgets.BudgetRepository;
import edu.cit.bramwell.wealthwise.features.transactions.TransactionRepository;
import edu.cit.bramwell.wealthwise.features.transactions.TransactionType;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final TransactionRepository transactionRepository;
    private final BudgetRepository budgetRepository;

    public ReportController(TransactionRepository transactionRepository,
                            BudgetRepository budgetRepository) {
        this.transactionRepository = transactionRepository;
        this.budgetRepository = budgetRepository;
    }

    @GetMapping("/monthly")
    public ResponseEntity<Map<String, Object>> getMonthlyReport() {
        double income = transactionRepository.findAll().stream()
                .filter(t -> t.getType() == TransactionType.INCOME)
                .mapToDouble(t -> t.getAmount())
                .sum();

        double expenses = transactionRepository.findAll().stream()
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .mapToDouble(t -> t.getAmount())
                .sum();

        Map<String, Object> report = new HashMap<>();
        report.put("income", income);
        report.put("expenses", expenses);
        report.put("budgets", budgetRepository.findAll());

        return ResponseEntity.ok(report);
    }

}