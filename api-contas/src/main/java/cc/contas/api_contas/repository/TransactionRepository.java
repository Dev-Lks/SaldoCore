package cc.contas.api_contas.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import cc.contas.api_contas.model.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {


}