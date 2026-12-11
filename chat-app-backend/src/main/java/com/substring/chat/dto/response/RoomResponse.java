package com.substring.chat.dto.response;

import java.time.Instant;

public record RoomResponse(String roomId, Instant createdAt) {
}
