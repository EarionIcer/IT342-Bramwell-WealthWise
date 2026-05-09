package edu.cit.bramwell.wealthwise.features.transactions;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import edu.cit.bramwell.wealthwise.features.auth.User;
import edu.cit.bramwell.wealthwise.features.shared.dto.ApiResponse;
import edu.cit.bramwell.wealthwise.features.users.UserRepository;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService service;
    private final UserRepository userRepository;

    public TransactionController(TransactionService service, UserRepository userRepository) {
        this.service = service;
        this.userRepository = userRepository;
    }

        @PostMapping
        public ResponseEntity<ApiResponse<Transaction>> addTransaction(
                @RequestParam String email,
                @RequestBody Transaction transaction) {

        User user = userRepository.findByEmail(email).orElseThrow();

        if (transaction.getAmount() == null || transaction.getAmount() <= 0) {
                ApiResponse<Transaction> errorResponse = ApiResponse.<Transaction>builder()
                        .success(false)
                        .data(null)
                        .error("Invalid amount")
                        .timestamp(LocalDateTime.now())
                        .build();

                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse); // ✅ add 400
        }

        if (transaction.getDateAdded() == null) {
                transaction.setDateAdded(LocalDate.now());
        }

        transaction.setUser(user);

        ApiResponse<Transaction> response = ApiResponse.<Transaction>builder()
                .success(true)
                .data(service.addTransaction(transaction))
                .error(null)
                .timestamp(LocalDateTime.now())
                .build();

        return ResponseEntity.status(HttpStatus.CREATED).body(response); // ✅ add 201
        }


    @GetMapping
    public ApiResponse<List<TransactionResponse>> getAllTransactions(
            @RequestParam String email
    ) {

        User user = userRepository.findByEmail(email).orElseThrow();

        return ApiResponse.<List<TransactionResponse>>builder()
                .success(true)
                .data(service.getAllTransactions(user))
                .error(null)
                .timestamp(LocalDateTime.now())
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<TransactionResponse> getTransaction(
            @PathVariable Long id,
            @RequestParam String email
    ) {

        User user = userRepository.findByEmail(email).orElseThrow();

        TransactionResponse tx = service.getTransaction(id, user);

        if (tx == null) {
            return ApiResponse.<TransactionResponse>builder()
                    .success(false)
                    .data(null)
                    .error("Transaction not found")
                    .timestamp(LocalDateTime.now())
                    .build();
        }

        return ApiResponse.<TransactionResponse>builder()
                .success(true)
                .data(tx)
                .error(null)
                .timestamp(LocalDateTime.now())
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<String> deleteTransaction(
            @PathVariable Long id,
            @RequestParam String email
    ) {

        User user = userRepository.findByEmail(email).orElseThrow();

        service.deleteTransaction(id, user);

        return ApiResponse.<String>builder()
                .success(true)
                .data("Transaction deleted")
                .error(null)
                .timestamp(LocalDateTime.now())
                .build();
    }
}