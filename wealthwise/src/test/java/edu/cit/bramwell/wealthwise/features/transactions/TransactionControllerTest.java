package edu.cit.bramwell.wealthwise.features.transactions;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import edu.cit.bramwell.wealthwise.features.auth.User;
import edu.cit.bramwell.wealthwise.features.users.UserRepository;

@SpringBootTest
@AutoConfigureMockMvc
@WithMockUser(username = "txnuser", roles = {"USER"})
public class TransactionControllerTest {

    @Autowired private MockMvc mockMvc;
    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @BeforeEach
    void setup() {
        // Ensure a test user exists before each test
        if (userRepository.findByEmail("test@example.com").isEmpty()) {
            User user = User.builder()
                    .email("test@example.com")
                    .username("txnuser")
                    .passwordHash(passwordEncoder.encode("password123"))
                    .build();
            userRepository.save(user);
        }
    }

    @Test
    @Tag("regression")
    void addExpenseTransaction_shouldReturnCreated() throws Exception {
        String json = "{\"type\":\"EXPENSE\",\"description\":\"Food\",\"amount\":100.0,"
                    + "\"category\":\"FOOD_DINING\",\"dateAdded\":\"2026-05-09\"}";

        mockMvc.perform(post("/api/transactions")
                .param("email", "test@example.com")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.description").value("Food"));
    }

    @Test
    @Tag("regression")
    void addTransactionInvalidAmount_shouldReturnBadRequest() throws Exception {
        String json = "{\"type\":\"EXPENSE\",\"description\":\"Invalid\",\"amount\":-50.0,"
                    + "\"category\":\"FOOD_DINING\",\"dateAdded\":\"2026-05-09\"}";

        mockMvc.perform(post("/api/transactions")
                .param("email", "test@example.com")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isBadRequest());
    }

    @Test
    @Tag("regression")
    void getTransactions_shouldReturnList() throws Exception {
        // Seed a transaction
        String json = "{\"type\":\"EXPENSE\",\"description\":\"Seed\",\"amount\":50.0,"
                    + "\"category\":\"FOOD_DINING\",\"dateAdded\":\"2026-05-09\"}";
        mockMvc.perform(post("/api/transactions")
                .param("email", "test@example.com")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isCreated());

        // Fetch list
        mockMvc.perform(get("/api/transactions")
                .param("email", "test@example.com"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").isArray());
    }
}
