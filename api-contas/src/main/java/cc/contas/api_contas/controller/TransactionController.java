package cc.contas.api_contas.controller;

import cc.contas.api_contas.model.Transaction;
import cc.contas.api_contas.service.TransactionService;
import org.antlr.v4.runtime.misc.NotNull;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;
@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "*") // Permite todas as origens; ajuste conforme necessário
public class TransactionController {
    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @GetMapping
    public List<Transaction> findAll() {
        return transactionService.findAll();
    }

    @GetMapping("/{id}")
    public Transaction findById(@PathVariable Long id) {
        //handle not found exception in service layer
        return transactionService.findById(id);
    }

    @GetMapping("/summary")
    public Transaction sumAllTransactions() {
        return transactionService.sumAllTransactions();
    }

    @PostMapping("/create")
    public ResponseEntity<Transaction> createTransaction(@RequestBody Transaction transaction) {
        Transaction savedTransaction = transactionService.save(transaction);
       return ResponseEntity.ok(savedTransaction);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Transaction> update(
            @PathVariable Long id, @RequestBody Transaction tx) {
        tx.setId(id);
        Transaction updated = transactionService.update(tx);
        return ResponseEntity.ok(updated);  // 200 OK com objeto atualizado
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        transactionService.delete(id);
        return ResponseEntity.noContent().build();  // 204 No Content
    }

}
