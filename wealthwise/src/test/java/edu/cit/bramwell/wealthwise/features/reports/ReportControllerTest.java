package edu.cit.bramwell.wealthwise.features.reports;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class ReportControllerTest {

    @Autowired private MockMvc mockMvc;

    @Test
    void getMonthlyReport_shouldReturnTotals() throws Exception {
        mockMvc.perform(get("/api/reports/monthly"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.income").exists())
                .andExpect(jsonPath("$.expenses").exists());
    }

    @Test
    void exportReportToCSV_shouldReturnFile() throws Exception {
        mockMvc.perform(get("/api/reports/export/csv"))
                .andExpect(status().isOk())
                .andExpect(header().string("Content-Type", "text/csv"));
    }
}
