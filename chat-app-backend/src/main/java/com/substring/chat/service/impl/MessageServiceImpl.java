package com.substring.chat.service.impl;

import com.substring.chat.dto.request.SendMessageRequest;
import com.substring.chat.dto.response.MessageResponse;
import com.substring.chat.entity.Message;
import com.substring.chat.entity.Room;
import com.substring.chat.exception.ResourceNotFoundException;
import com.substring.chat.mapper.ChatMapper;
import com.substring.chat.repository.MessageRepository;
import com.substring.chat.repository.RoomRepository;
import com.substring.chat.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MessageServiceImpl implements MessageService {
    
    private final MessageRepository messageRepository;
    private final RoomRepository roomRepository;
    private final ChatMapper chatMapper;
    
    @Override
    @org.springframework.transaction.annotation.Transactional
    public MessageResponse sendMessage(String roomId, SendMessageRequest request) {
        
        Room room = findRoom(roomId);
        Message saved = messageRepository.save(chatMapper.toMessage(request, room));
        return chatMapper.toMessageResponse(saved);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<MessageResponse> getMessage(String roomId, int page, int size) {
        
        findRoom(roomId);
        PageRequest pageRequest = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 100));
        
        List<MessageResponse> messages = new ArrayList<>(
                messageRepository.findByRoom_RoomIdOrderBySentAtDescIdDesc(roomId, pageRequest)
                        .stream()
                        .map(chatMapper::toMessageResponse)
                        .toList());
        Collections.reverse(messages);
        return messages;
    }
    
    private Room findRoom(String roomId) {
        return roomRepository.findByRoomId(roomId)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found " + roomId));
    }
}
