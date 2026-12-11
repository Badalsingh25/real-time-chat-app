package com.substring.chat.mapper;

import com.substring.chat.dto.request.CreateRoomRequest;
import com.substring.chat.dto.request.SendMessageRequest;
import com.substring.chat.dto.response.MessageResponse;
import com.substring.chat.dto.response.RoomResponse;
import com.substring.chat.entity.Message;
import com.substring.chat.entity.Room;
import org.springframework.stereotype.Component;

@Component
public class ChatMapper {
    
    public Room toRoom(CreateRoomRequest request) {
        return Room.builder()
                .roomId(request.roomId())
                .build();
    }
    
    public Message toMessage(SendMessageRequest request, Room room) {
        return Message.builder()
                .room(room)
                .sender(request.sender().trim())
                .content(request.content().trim())
                .build();
    }
    
    public RoomResponse toRoomResponse(Room room) {
        return new RoomResponse(room.getRoomId(), room.getCreatedAt());
    }
    
    public MessageResponse toMessageResponse(Message message) {
        return new MessageResponse(
                message.getId(),
                message.getRoom().getRoomId(),
                message.getSender(),
                message.getContent(),
                message.getSentAt()
        );
    }
}
