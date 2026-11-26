package cc.contas.api_contas.service;

import cc.contas.api_contas.dto.TransactionRequest;
import cc.contas.api_contas.dto.TransactionResponse;
import cc.contas.api_contas.dto.TransactionSummaryResponse;
import cc.contas.api_contas.exception.TransactionNotFoundException;
import cc.contas.api_contas.model.Transaction;
import cc.contas.api_contas.model.TransactionType;
import cc.contas.api_contas.repository.TransactionRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Coordinates transaction persistence, filtering, and financial summary calculations.
 */
@Service
public class TransactionService {

    private static final String DEFAULT_CATEGORY = "Outro";
    private final TransactionRepository repository;

    public TransactionService(TransactionRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<TransactionResponse> list(
            TransactionType type,
            String category,
            LocalDate startDate,
            LocalDate endDate
    ) {
        Sort newestFirst = Sort.by(Sort.Direction.DESC, "date", "id");
        String cleanCategory = blankToNull(category);
        return repository.search(type, cleanCategory, startDate, endDate, newestFirst)
                .stream()
                .map(TransactionResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public Page<TransactionResponse> listPaged(
            TransactionType type,
            String category,
            LocalDate startDate,
            LocalDate endDate,
            Pageable pageable
    ) {
        return repository.searchPaged(type, blankToNull(category), startDate, endDate, pageable)
                .map(TransactionResponse::fromEntity);
    }

    @Transactional(readOnly = true)
    public TransactionResponse getById(Long id) {
        return TransactionResponse.fromEntity(requireEntity(id));
    }

    @Transactional
    public TransactionResponse create(TransactionRequest req) {
        Transaction entity = new Transaction();
        applyRequest(entity, req);
        return TransactionResponse.fromEntity(repository.save(entity));
    }

    @Transactional
    public TransactionResponse update(Long id, TransactionRequest req) {
        Transaction entity = requireEntity(id);
        applyRequest(entity, req);
        return TransactionResponse.fromEntity(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new TransactionNotFoundException("Transaction not found: " + id);
        }
        repository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public TransactionSummaryResponse summarize(
            TransactionType type,
            String category,
            LocalDate startDate,
            LocalDate endDate
    ) {
        List<Transaction> rows = repository.search(
                type,
                blankToNull(category),
                startDate,
                endDate,
                Sort.unsorted()
        );

        BigDecimal income = BigDecimal.ZERO;
        BigDecimal expense = BigDecimal.ZERO;
        Map<String, BigDecimal> categoryTotals = new LinkedHashMap<>();

        for (Transaction row : rows) {
            BigDecimal val = row.getTransactionValue();
            if (row.getType() == TransactionType.INCOME) {
                income = income.add(val);
            } else {
                expense = expense.add(val);
            }
            String cat = (row.getCategory() == null || row.getCategory().isBlank())
                    ? DEFAULT_CATEGORY
                    : row.getCategory();
            categoryTotals.merge(cat, val, BigDecimal::add);
        }

        return new TransactionSummaryResponse(income, expense, income.subtract(expense), categoryTotals);
    }

    private Transaction requireEntity(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new TransactionNotFoundException("Transaction not found: " + id));
    }

    private void applyRequest(Transaction target, TransactionRequest req) {
        target.setDescription(req.description().trim());
        target.setTransactionValue(req.transactionValue());
        target.setType(req.type());
        String cleanCat = blankToNull(req.category());
        target.setCategory(cleanCat == null ? DEFAULT_CATEGORY : cleanCat);
        target.setDate(req.date());
    }

    private String blankToNull(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        return value.trim();
    }
}
