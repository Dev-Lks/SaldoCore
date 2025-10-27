package cc.contas.api_contas.service;


import cc.contas.api_contas.exception.TransactionNotFoundException;
import cc.contas.api_contas.model.Transaction;
import cc.contas.api_contas.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class TransactionService {
    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository repository) {
        this.transactionRepository = repository;
    }

    public List<Transaction> findAll(){
        return transactionRepository.findAll();
    }

    public Transaction save(Transaction transaction){
        return transactionRepository.save(transaction);
    }

    public Transaction findById(Long id){
        return transactionRepository.findById(id).orElseThrow(() -> new TransactionNotFoundException("Transaction not found with id: " + id));
    }

    public Transaction sumAllTransactions() {
        BigDecimal total = transactionRepository.findAll().stream()
                .map(Transaction::getTransactionValue)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Transaction summary = new Transaction();
        summary.setDescription("Summary");
        summary.setTransactionValue(total);
        return summary;
    }

    public Transaction update(Transaction transaction){
        if(!transactionRepository.existsById(transaction.getId())){
            throw new TransactionNotFoundException("Transaction not found with id: " + transaction.getId());
        }
        return transactionRepository.save(transaction);
    }

    public void delete(Long id){
        if(!transactionRepository.existsById(id)){
            throw new TransactionNotFoundException("Transaction not found with id: " + id);
        }
        transactionRepository.deleteById(id);
    }
}
