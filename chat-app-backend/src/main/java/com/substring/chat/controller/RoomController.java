package com.substring.chat.controller;

import com.substring.chat.dto.request.CreateRoomRequest;
import com.substring.chat.dto.response.ApiResponse;
import com.substring.chat.dto.response.MessageResponse;
import com.substring.chat.dto.response.RoomResponse;
import com.substring.chat.service.MessageService;
import com.substring.chat.service.RoomService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/v1/rooms")
@CrossOrigin(origins = "${app.cors.allowed-origin}")
@RequiredArgsConstructor
public class RoomController {
    
    private final RoomService roomService;
    private final MessageService messageService;
    
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<RoomResponse> createRoom(@Valid @RequestBody CreateRoomRequest request) {
        return ApiResponse.success("Room created", roomService.createRoom(request));
    }
    
    @GetMapping("/{roomId}")
    public ApiResponse<RoomResponse> getRoom(@PathVariable String roomId) {
        return ApiResponse.success("Room found", roomService.getRoom(roomId));
    }
    
    @GetMapping("/{roomId}/messages")
    public ApiResponse<List<MessageResponse>> getMessages(
            @PathVariable String roomId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        
        return ApiResponse.success("Message fetched", messageService.getMessage(roomId, page, size));
    }
}
