package edu.cit.bramwell.wealthwise.features.budgets;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import edu.cit.bramwell.wealthwise.features.auth.User;
import edu.cit.bramwell.wealthwise.features.users.UserRepository;

@SpringBootTest
@AutoConfigureMockMvc
@WithMockUser(username = "budgetuser", roles = {"USER"})
public class BudgetControllerTest {

    @Autowired private MockMvc mockMvc;
    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @BeforeEach
    void setup() {
        // Ensure a test user exists before each test
        if (userRepository.findByEmail("test@example.com").isEmpty()) {
            User user = User.builder()
                    .email("test@example.com")
                    .username("budgetuser")
                    .passwordHash(passwordEncoder.encode("password123"))
                    .build();
            userRepository.save(user);
        }
    }

    @Test
    @Tag("regression")
    void addBudget_shouldReturnCreated() throws Exception {
        mockMvc.perform(post("/api/budgets")
                .param("email", "test@example.com")
                .param("category", "FOOD_DINING")
                .param("limitAmount", "500.0"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.category").value("FOOD_DINING"))
                .andExpect(jsonPath("$.data.limitAmount").value(500.0));
    }
}
