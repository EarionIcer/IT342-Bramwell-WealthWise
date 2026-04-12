package edu.cit.bramwell.wealthwise.service;

import java.util.List;

import org.springframework.stereotype.Service;

import edu.cit.bramwell.wealthwise.entity.Transaction;
import edu.cit.bramwell.wealthwise.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TransactionService {
    private final TransactionRepository repository;

    public Transaction addTransaction(Transaction transaction) {
        return repository.save(transaction);
    }

    public List<Transaction> getAllTransactions() {
        return repository.findAll();
    }

    public Transaction getTransaction(Long id) {
        return repository.findById(id).orElse(null);
    }

    public void deleteTransaction(Long id) {
        repository.deleteById(id);
    }
}
