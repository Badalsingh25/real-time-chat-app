package com.substring.chat.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CreateRoomRequest(
        @NotBlank(message = "Room id is required")
        @Size(min = 3, max = 50, message = "Room id must be 3 to 50 character.")
        @Pattern(regexp = "^[A-Za-z0-9_-]+$", message = "Room id can contain only letters, numbers, - and _")
        String roomId
) {

}
