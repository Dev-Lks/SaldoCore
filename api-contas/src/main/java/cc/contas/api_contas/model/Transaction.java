package cc.contas.api_contas.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;



@Data
@Entity
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String description;
    private BigDecimal transactionValue; // não posso usar "value" pq é palavra reservada do SQL
    private String type; // INCOME ou EXPENSE
    private String category;
    private LocalDate date;


}
