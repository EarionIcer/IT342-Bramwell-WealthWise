package edu.cit.bramwell.wealthwise.features.auth;

import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@WithMockUser(username = "testuser", roles = {"USER"})
public class AuthControllerTest {

    @Autowired private MockMvc mockMvc;

    @Test
    @Tag("regression")
    void registerValidUser_shouldReturnToken() throws Exception {
        String unique = String.valueOf(System.currentTimeMillis());
        String json = String.format(
            "{\"username\":\"user_%s\",\"email\":\"user%s@example.com\",\"password\":\"password123\"}",
            unique, unique
        );

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").exists());
    }

    @Test
    @Tag("regression")
    void registerDuplicateEmail_shouldReturnConflict() throws Exception {
        String unique = String.valueOf(System.currentTimeMillis());
        String email = "dup" + unique + "@example.com";

        // First registration → expect 200 OK (your controller returns OK, not Created)
        String first = String.format("{\"username\":\"user1_%s\",\"email\":\"%s\",\"password\":\"password123\"}", unique, email);
        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(first))
                .andExpect(status().isOk());

        // Duplicate email with different username → expect 409 Conflict
        String dup = String.format("{\"username\":\"user2_%s\",\"email\":\"%s\",\"password\":\"password123\"}", unique, email);
        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(dup))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.error").value("Email already in use"));
    }


}
