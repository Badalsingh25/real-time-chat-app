package com.substring.chat.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {
    
    @Value("${app.cors.allowed-origin}")
    private String allowedOrigin;
    
    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        //client connect to ws://localhost:8080/chat
        registry.addEndpoint("/chat")
                .setAllowedOrigins(allowedOrigin);
    }
    
    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        //Server -> client : subscriptions
        registry.enableSimpleBroker("/topic", "/queue");
        
        //Client -> server : routed to @MessageMapping methods
        registry.setApplicationDestinationPrefixes("/app");
    }
    
}
