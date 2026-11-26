package cc.contas.api_contas.controller;

import cc.contas.api_contas.repository.TransactionRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class TransactionControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private TransactionRepository repository;

    @BeforeEach
    void setUp() {
        repository.deleteAll();
    }

    @Test
    void shouldCreateQuerySummarizeUpdateAndDeleteTransaction() throws Exception {
        String createPayload = """
                {
                  "description": "Salário Backend",
                  "transactionValue": 3000.00,
                  "type": "INCOME",
                  "category": "Salário",
                  "date": "2026-11-01"
                }
                """;

        mockMvc.perform(post("/api/transactions/create")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.description").value("Salário Backend"))
                .andExpect(jsonPath("$.type").value("INCOME"));

        String expensePayload = """
                {
                  "description": "Aluguel",
                  "transactionValue": 1200.00,
                  "type": "EXPENSE",
                  "category": "Utilidades",
                  "date": "2026-11-05"
                }
                """;

        mockMvc.perform(post("/api/transactions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(expensePayload))
                .andExpect(status().isCreated());

        mockMvc.perform(get("/api/transactions/summary"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalIncome").value(3000.00))
                .andExpect(jsonPath("$.totalExpense").value(1200.00))
                .andExpect(jsonPath("$.balance").value(1800.00));

        Long firstId = repository.findAll().getFirst().getId();

        String updatePayload = """
                {
                  "description": "Salário Ajustado",
                  "transactionValue": 3500.00,
                  "type": "INCOME",
                  "category": "Salário",
                  "date": "2026-11-01"
                }
                """;

        mockMvc.perform(put("/api/transactions/{id}", firstId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updatePayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.description").value("Salário Ajustado"));

        mockMvc.perform(get("/api/transactions").param("type", "EXPENSE"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].description").value("Aluguel"));

        mockMvc.perform(delete("/api/transactions/{id}", firstId))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/transactions/{id}", firstId))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void shouldReturnValidationDetailsOnInvalidPayload() throws Exception {
        String invalidPayload = """
                {
                  "description": "",
                  "transactionValue": -10,
                  "type": null,
                  "date": null
                }
                """;

        mockMvc.perform(post("/api/transactions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidPayload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.details.description").exists())
                .andExpect(jsonPath("$.details.transactionValue").exists())
                .andExpect(jsonPath("$.details.type").exists())
                .andExpect(jsonPath("$.details.date").exists());
    }
}
