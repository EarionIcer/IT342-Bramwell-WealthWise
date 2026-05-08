package edu.cit.bramwell.wealthwise.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import edu.cit.bramwell.wealthwise.dto.TransactionResponse;
import edu.cit.bramwell.wealthwise.entity.Transaction;
import edu.cit.bramwell.wealthwise.entity.User;
import edu.cit.bramwell.wealthwise.repository.TransactionRepository;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    private TransactionResponse mapToResponse(Transaction tx) {
        return TransactionResponse.builder()
                .id(tx.getId())
                .type(tx.getType())
                .description(tx.getDescription())
                .amount(tx.getAmount())
                .category(tx.getCategory())
                .dateAdded(tx.getDateAdded())
                .build();
    }

    public Transaction addTransaction(Transaction transaction) {
        return transactionRepository.save(transaction);
    }

    public List<TransactionResponse> getAllTransactions(User user) {
        return transactionRepository.findByUser(user)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public TransactionResponse getTransaction(Long id, User user) {
        Transaction tx = transactionRepository
                .findByIdAndUser(id, user)
                .orElse(null);

        if (tx == null) return null;

        return mapToResponse(tx);
    }

    public void deleteTransaction(Long id, User user) {
        Transaction tx = transactionRepository
                .findByIdAndUser(id, user)
                .orElse(null);

        if (tx != null) {
            transactionRepository.delete(tx);
        }
    }
}