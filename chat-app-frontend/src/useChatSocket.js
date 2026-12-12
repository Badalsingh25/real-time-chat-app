import { useEffect, useRef, useState } from "react";
import { Client } from "@stomp/stompjs";

// Matches registry.addEndpoint("/chat") in WebSocketConfig
const WS_URL = import.meta.env.VITE_WS_URL ?? "ws://localhost:8080/chat";

/*
  One WebSocket connection for the whole app, speaking STOMP.

  Spring side                           This file
  -----------                           ---------
  addEndpoint("/chat")                  brokerURL: WS_URL
  enableSimpleBroker("/topic")          client.subscribe("/topic/rooms/{id}")
  setApplicationDestinationPrefixes     client.publish("/app/rooms/{id}/send")
    ("/app")
  @SendToUser("/queue/errors")          client.subscribe("/user/queue/errors")
*/
export function useChatSocket({ enabled, roomIds, onMessage, onError }) {
  const [connected, setConnected] = useState(false);
  const clientRef = useRef(null);
  const subsRef = useRef(new Map()); // roomId -> subscription
  const handlersRef = useRef({ onMessage, onError });

  // Always call the newest callbacks, without reconnecting
  useEffect(() => {
    handlersRef.current = { onMessage, onError };
  });

  // 1. Open the connection once, and close it when the component goes away
  useEffect(() => {
    if (!enabled) return;

    const client = new Client({ brokerURL: WS_URL, reconnectDelay: 3000 });
    const subs = subsRef.current;

    client.onConnect = () => {
      // Server-to-me errors, like "Room not found"
      client.subscribe("/user/queue/errors", (frame) => {
        handlersRef.current.onError(JSON.parse(frame.body).message);
      });
      setConnected(true);
    };

    client.onWebSocketClose = () => {
      subs.clear(); // old subscriptions died with the connection
      setConnected(false);
    };

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
      subs.clear();
      clientRef.current = null;
      setConnected(false);
    };
  }, [enabled]);

  // 2. Keep one subscription per saved room
  const key = roomIds.join(",");
  useEffect(() => {
    const client = clientRef.current;
    if (!connected || !client) return;

    const wanted = key ? key.split(",") : [];
    const subs = subsRef.current;

    wanted.forEach((roomId) => {
      if (subs.has(roomId)) return;
      const subscription = client.subscribe(`/topic/rooms/${roomId}`, (frame) => {
        handlersRef.current.onMessage(JSON.parse(frame.body));
      });
      subs.set(roomId, subscription);
    });

    for (const [roomId, subscription] of subs) {
      if (!wanted.includes(roomId)) {
        subscription.unsubscribe();
        subs.delete(roomId);
      }
    }
  }, [connected, key]);

  // 3. Send: the server saves it, then broadcasts it back to everyone in the room
  function send(roomId, sender, content) {
    clientRef.current?.publish({
      destination: `/app/rooms/${roomId}/send`,
      body: JSON.stringify({ sender, content }),
    });
  }

  return { connected, send };
}
