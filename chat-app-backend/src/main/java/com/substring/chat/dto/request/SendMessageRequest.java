package com.substring.chat.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record SendMessageRequest(
        
        @NotBlank(message = "Sender is required")
        @Size(max = 50, message = "Sender can be at most 50 characters")
        String sender,
        
        @NotBlank(message = "Message cannot be empty")
        @Size(max = 2000, message = "Message can be at most 2000 characters")
        String content

) {
}
