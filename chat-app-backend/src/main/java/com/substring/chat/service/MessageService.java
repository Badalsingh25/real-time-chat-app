package com.substring.chat.service;

import com.substring.chat.dto.request.SendMessageRequest;
import com.substring.chat.dto.response.MessageResponse;

import java.util.List;

public interface MessageService {
    
    MessageResponse sendMessage(String roomId, SendMessageRequest request);
    
    List<MessageResponse> getMessage(String roomId, int page, int size);
}
