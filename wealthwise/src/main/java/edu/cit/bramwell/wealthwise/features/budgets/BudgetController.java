package edu.cit.bramwell.wealthwise.features.budgets;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import edu.cit.bramwell.wealthwise.features.auth.User;
import edu.cit.bramwell.wealthwise.features.shared.dto.ApiResponse;
import edu.cit.bramwell.wealthwise.features.transactions.TransactionCategory;
import edu.cit.bramwell.wealthwise.features.users.UserRepository;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    private final BudgetService budgetService;
    private final UserRepository userRepository;

    public BudgetController(BudgetService budgetService, UserRepository userRepository) {
        this.budgetService = budgetService;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ApiResponse<List<BudgetResponse>> getBudgets(@RequestParam String email) {

        User user = userRepository.findByEmail(email).orElseThrow();

        return ApiResponse.<List<BudgetResponse>>builder()
                .success(true)
                .data(budgetService.getUserBudgets(user))
                .error(null)
                .timestamp(LocalDateTime.now())
                .build();
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Budget>> saveBudget(
            @RequestParam String email,
            @RequestParam TransactionCategory category,
            @RequestParam Double limitAmount) {

        User user = userRepository.findByEmail(email).orElseThrow();

        Budget budget = budgetService.saveBudget(user, category, limitAmount);

        ApiResponse<Budget> response = ApiResponse.<Budget>builder()
                .success(true)
                .data(budget)
                .error(null)
                .timestamp(LocalDateTime.now())
                .build();

        return ResponseEntity.status(HttpStatus.CREATED).body(response); // ✅ add 201
    }


    @DeleteMapping("/{id}")
    public ApiResponse<String> deleteBudget(@PathVariable Long id) {

        budgetService.deleteBudget(id);

        return ApiResponse.<String>builder()
                .success(true)
                .data("Budget deleted")
                .error(null)
                .timestamp(LocalDateTime.now())
                .build();
    }
}