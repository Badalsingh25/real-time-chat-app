import { useEffect, useRef, useState } from "react";
import Avatar from "./Avatar";
import { formatTime } from "../utils";

function ChatRoom({ room, name, connected, onBack, onSend }) {
  const [text, setText] = useState("");
  const bottomRef = useRef(null);

  // Scroll to the newest message
  useEffect(() => {
    bottomRef.current.scrollIntoView({ block: "end" });
  }, [room.messages.length]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim() || !connected) return;
    onSend(text.trim());
    setText("");
  }

  return (
    <section className="chat">
      <header className="chat-head">
        <button className="back" onClick={onBack} aria-label="Back to rooms">
          ←
        </button>
        <Avatar text={room.roomId} />
        <div className="chat-title">
          <h2>{room.roomId}</h2>
          <span className="status">{connected ? "Connected" : "Reconnecting…"}</span>
        </div>
      </header>

      <div className="messages">
        {room.messages.map((message, index) => {
          const mine = message.sender === name;
          const firstOfGroup = room.messages[index - 1]?.sender !== message.sender;
          return (
            <div key={message.id} className={mine ? "message mine" : "message"}>
              {!mine && firstOfGroup && <span className="sender">{message.sender}</span>}
              <p className="bubble">{message.content}</p>
              <time>{formatTime(message.sentAt)}</time>
            </div>
          );
        })}
        {room.messages.length === 0 && <p className="hint">Say hello 👋</p>}
        <div ref={bottomRef}></div>
      </div>

      <form className="composer" onSubmit={handleSubmit}>
        <input
          aria-label="Message"
          placeholder={connected ? "Type a message" : "Connecting…"}
          value={text}
          maxLength={2000}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="send" disabled={!text.trim() || !connected} aria-label="Send">
          ➤
        </button>
      </form>
    </section>
  );
}

export default ChatRoom;
