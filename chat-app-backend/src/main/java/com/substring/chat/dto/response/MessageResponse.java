package com.substring.chat.dto.response;

import java.time.Instant;

public record MessageResponse(Long id, String roomId, String sender, String content, Instant sentAt) {
}
