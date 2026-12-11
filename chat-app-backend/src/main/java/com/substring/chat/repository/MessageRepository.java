package com.substring.chat.repository;

import com.substring.chat.entity.Message;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MessageRepository extends JpaRepository<Message, Long> {

    Page<Message> findByRoom_RoomIdOrderBySentAtDescIdDesc(String roomId, Pageable pageable);
}
