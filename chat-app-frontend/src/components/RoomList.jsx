import { useState } from "react";
import Avatar from "./Avatar";
import { formatTime } from "../utils";

function RoomList({ name, rooms, activeId, onOpen, onNew }) {
  const [search, setSearch] = useState("");

  const visible = rooms.filter((room) =>
    room.roomId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <aside className="sidebar">
      <header className="sidebar-head">
        <div>
          <small>Hello,</small>
          <h1>{name}</h1>
        </div>
        <Avatar text={name} />
      </header>

      <input
        className="search"
        aria-label="Search rooms"
        placeholder="Search rooms"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul className="rooms">
        {visible.map((room) => {
          const last = room.messages.at(-1);
          return (
            <li key={room.roomId}>
              <button
                className={room.roomId === activeId ? "room active" : "room"}
                onClick={() => onOpen(room.roomId)}
              >
                <Avatar text={room.roomId} />
                <span className="room-text">
                  <strong>{room.roomId}</strong>
                  <span>{last ? `${last.sender}: ${last.content}` : "No messages yet"}</span>
                </span>
                {last && <time>{formatTime(last.sentAt)}</time>}
              </button>
            </li>
          );
        })}
        {visible.length === 0 && <li className="no-result">No rooms found</li>}
      </ul>

      <button className="fab" onClick={onNew} aria-label="Join or create a room">
        +
      </button>
    </aside>
  );
}

export default RoomList;
