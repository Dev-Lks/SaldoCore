package cc.contas.api_contas.dto;

import cc.contas.api_contas.model.TransactionType;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Request payload for creating or updating a financial transaction.
 */
public record TransactionRequest(
        @NotBlank(message = "Description is required")
        @Size(max = 150, message = "Description must be at most 150 characters")
        String description,

        @NotNull(message = "Transaction value is required")
        @DecimalMin(value = "0.01", message = "Transaction value must be greater than zero")
        @Digits(integer = 13, fraction = 2, message = "Transaction value must have at most 2 decimal places")
        BigDecimal transactionValue,

        @NotNull(message = "Transaction type is required (INCOME or EXPENSE)")
        TransactionType type,

        @Size(max = 80, message = "Category must be at most 80 characters")
        String category,

        @NotNull(message = "Date is required")
        LocalDate date
) {
}
