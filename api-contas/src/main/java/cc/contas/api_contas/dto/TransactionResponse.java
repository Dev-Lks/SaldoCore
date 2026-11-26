package cc.contas.api_contas.dto;

import cc.contas.api_contas.model.Transaction;
import cc.contas.api_contas.model.TransactionType;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Response representation of a persisted financial transaction.
 */
public record TransactionResponse(
        Long id,
        String description,
        BigDecimal transactionValue,
        TransactionType type,
        String category,
        LocalDate date
) {
    public static TransactionResponse fromEntity(Transaction tx) {
        return new TransactionResponse(
                tx.getId(),
                tx.getDescription(),
                tx.getTransactionValue(),
                tx.getType(),
                tx.getCategory(),
                tx.getDate()
        );
    }
}
