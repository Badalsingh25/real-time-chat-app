package com.substring.chat.service;

import com.substring.chat.dto.request.CreateRoomRequest;
import com.substring.chat.dto.response.RoomResponse;

public interface RoomService {
    
    RoomResponse createRoom(CreateRoomRequest request);
    
    RoomResponse getRoom(String roomId);
}
