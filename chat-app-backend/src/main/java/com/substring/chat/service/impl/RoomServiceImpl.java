package com.substring.chat.service.impl;

import com.substring.chat.dto.request.CreateRoomRequest;
import com.substring.chat.dto.response.RoomResponse;
import com.substring.chat.entity.Room;
import com.substring.chat.exception.ResourceNotFoundException;
import com.substring.chat.mapper.ChatMapper;
import com.substring.chat.repository.RoomRepository;
import com.substring.chat.service.RoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RoomServiceImpl implements RoomService {
    
    private final RoomRepository roomRepository;
    private final ChatMapper chatMapper;
    
    @Override
    @Transactional
    public RoomResponse createRoom(CreateRoomRequest request) {
        
        if (roomRepository.existsByRoomId(request.roomId())) {
            throw new DuplicateKeyException("Room id already exists.");
        }
        Room saved = roomRepository.save(chatMapper.toRoom(request));
        return chatMapper.toRoomResponse(saved);
    }
    
    @Override
    @Transactional(readOnly = true)
    public RoomResponse getRoom(String roomId) {
        return roomRepository.findByRoomId(roomId)
                .map(chatMapper::toRoomResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found: " + roomId));
    }
}
