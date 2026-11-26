package cc.contas.api_contas.dto;

import java.math.BigDecimal;
import java.util.Map;

/**
 * Aggregated financial summary across transactions.
 */
public record TransactionSummaryResponse(
        BigDecimal totalIncome,
        BigDecimal totalExpense,
        BigDecimal balance,
        Map<String, BigDecimal> byCategory
) {
}
