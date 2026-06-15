package edu.cit.bramwell.wealthwise.features.shared.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ApiResponse<T> {
    private boolean success;
    private T data;
    private String error;
    @Builder.Default
    private LocalDateTime timestamp = LocalDateTime.now();
}
