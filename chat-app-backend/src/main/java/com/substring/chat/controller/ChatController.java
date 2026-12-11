package com.substring.chat.controller;

import com.substring.chat.dto.request.SendMessageRequest;
import com.substring.chat.dto.response.ApiResponse;
import com.substring.chat.dto.response.MessageResponse;
import com.substring.chat.exception.ResourceNotFoundException;
import com.substring.chat.service.MessageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.*;
import org.springframework.messaging.handler.annotation.support.MethodArgumentNotValidException;
import org.springframework.messaging.simp.annotation.SendToUser;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
public class ChatController {
    
    private final MessageService messageService;
    
    //Client sent to /api/rooms/{roomId}/send, everyone in the room receives it
    @MessageMapping("/rooms/{roomId}/send")
    @SendTo("/topic/rooms/{roomId}")
    public MessageResponse sendMessage(@DestinationVariable String roomId,
                                       @Valid @Payload SendMessageRequest request) {
        return messageService.sendMessage(roomId, request);
    }
    
    //Websocket error go to only the sender, on user/queue/error
    @MessageExceptionHandler(ResourceNotFoundException.class)
    @SendToUser(destinations = "/queue/errors", broadcast = false)
    public ApiResponse<Void> handleNotFound(ResourceNotFoundException ex) {
        return ApiResponse.error(ex.getMessage());
    }
    
    @MessageExceptionHandler(MethodArgumentNotValidException.class)
    @SendToUser(destinations = "/queue/errors", broadcast = false)
    public ApiResponse<Void> handleInvalidMessage() {
        return ApiResponse.error("Invalid message : check sender and content");
    }
}
