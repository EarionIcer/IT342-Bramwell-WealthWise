package edu.cit.bramwell.wealthwise.features.transactions;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class TransactionControllerTest {

    @Autowired private MockMvc mockMvc;

    @Test
    void addExpenseTransaction_shouldReturnCreated() throws Exception {
        String json = "{\"type\":\"EXPENSE\",\"description\":\"Food\",\"amount\":100.0,\"category\":\"FOOD_DINING\"}";

        mockMvc.perform(post("/api/transactions")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.description").value("Food"));
    }

    @Test
    void addTransactionInvalidAmount_shouldReturnBadRequest() throws Exception {
        String json = "{\"type\":\"EXPENSE\",\"description\":\"Invalid\",\"amount\":-50.0,\"category\":\"FOOD_DINING\"}";

        mockMvc.perform(post("/api/transactions")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Invalid amount"));
    }

    @Test
    void getTransactions_shouldReturnList() throws Exception {
        mockMvc.perform(get("/api/transactions"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray());
    }
}
