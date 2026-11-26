package cc.contas.api_contas.service;

import cc.contas.api_contas.dto.TransactionRequest;
import cc.contas.api_contas.dto.TransactionResponse;
import cc.contas.api_contas.dto.TransactionSummaryResponse;
import cc.contas.api_contas.exception.TransactionNotFoundException;
import cc.contas.api_contas.model.Transaction;
import cc.contas.api_contas.model.TransactionType;
import cc.contas.api_contas.repository.TransactionRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Sort;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class TransactionServiceTest {

    @Mock
    private TransactionRepository repository;

    @InjectMocks
    private TransactionService service;

    @Test
    void createShouldNormalizeCategoryAndPersistTransaction() {
        TransactionRequest request = new TransactionRequest(
                "  Salário mensal  ",
                new BigDecimal("4500.00"),
                TransactionType.INCOME,
                "   ",
                LocalDate.of(2026, 11, 10)
        );

        Transaction saved = Transaction.builder()
                .id(1L)
                .description("Salário mensal")
                .transactionValue(new BigDecimal("4500.00"))
                .type(TransactionType.INCOME)
                .category("Outro")
                .date(LocalDate.of(2026, 11, 10))
                .build();

        when(repository.save(any(Transaction.class))).thenReturn(saved);

        TransactionResponse response = service.create(request);

        assertThat(response.id()).isEqualTo(1L);
        assertThat(response.description()).isEqualTo("Salário mensal");
        assertThat(response.category()).isEqualTo("Outro");
        verify(repository).save(any(Transaction.class));
    }

    @Test
    void summarizeShouldComputeTotalsBalanceAndCategories() {
        List<Transaction> rows = List.of(
                Transaction.builder()
                        .id(1L)
                        .description("Freelance")
                        .transactionValue(new BigDecimal("2000.00"))
                        .type(TransactionType.INCOME)
                        .category("Freelance")
                        .date(LocalDate.of(2026, 11, 5))
                        .build(),
                Transaction.builder()
                        .id(2L)
                        .description("Mercado")
                        .transactionValue(new BigDecimal("350.50"))
                        .type(TransactionType.EXPENSE)
                        .category("Alimentação")
                        .date(LocalDate.of(2026, 11, 6))
                        .build(),
                Transaction.builder()
                        .id(3L)
                        .description("Restaurante")
                        .transactionValue(new BigDecimal("149.50"))
                        .type(TransactionType.EXPENSE)
                        .category("Alimentação")
                        .date(LocalDate.of(2026, 11, 7))
                        .build()
        );

        when(repository.search(null, null, null, null, Sort.unsorted())).thenReturn(rows);

        TransactionSummaryResponse summary = service.summarize(null, null, null, null);

        assertThat(summary.totalIncome()).isEqualByComparingTo("2000.00");
        assertThat(summary.totalExpense()).isEqualByComparingTo("500.00");
        assertThat(summary.balance()).isEqualByComparingTo("1500.00");
        assertThat(summary.byCategory()).containsEntry("Alimentação", new BigDecimal("500.00"));
        assertThat(summary.byCategory()).containsEntry("Freelance", new BigDecimal("2000.00"));
    }

    @Test
    void getByIdShouldThrowWhenMissing() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.getById(99L))
                .isInstanceOf(TransactionNotFoundException.class)
                .hasMessageContaining("99");
    }
}
