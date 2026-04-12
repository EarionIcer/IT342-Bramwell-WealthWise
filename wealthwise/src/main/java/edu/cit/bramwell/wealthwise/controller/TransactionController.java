package edu.cit.bramwell.wealthwise.controller;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import edu.cit.bramwell.wealthwise.dto.ApiResponse;
import edu.cit.bramwell.wealthwise.entity.Transaction;
import edu.cit.bramwell.wealthwise.service.TransactionService;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {
    private final TransactionService service;

    public TransactionController(TransactionService service) {
        this.service = service;
    }

    @PostMapping
    public ApiResponse<Transaction> addTransaction(@RequestBody Transaction transaction) {
        if (transaction.getDateAdded() == null) {
            transaction.setDateAdded(LocalDate.now());
        }
        return ApiResponse.<Transaction>builder()
                .success(true)
                .data(service.addTransaction(transaction))
                .error(null)
                .timestamp(LocalDateTime.now())
                .build();
    }

    @GetMapping
    public ApiResponse<List<Transaction>> getAllTransactions() {
        return ApiResponse.<List<Transaction>>builder()
                .success(true)
                .data(service.getAllTransactions())
                .error(null)
                .timestamp(LocalDateTime.now())
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<Transaction> getTransaction(@PathVariable Long id) {
        Transaction tx = service.getTransaction(id);
        if (tx == null) {
            return ApiResponse.<Transaction>builder()
                    .success(false)
                    .data(null)
                    .error("Transaction not found")
                    .timestamp(LocalDateTime.now())
                    .build();
        }
        return ApiResponse.<Transaction>builder()
                .success(true)
                .data(tx)
                .error(null)
                .timestamp(LocalDateTime.now())
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<String> deleteTransaction(@PathVariable Long id) {
        service.deleteTransaction(id);
        return ApiResponse.<String>builder()
                .success(true)
                .data("Transaction deleted")
                .error(null)
                .timestamp(LocalDateTime.now())
                .build();
    }
}
