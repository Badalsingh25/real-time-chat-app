import { useEffect, useState } from "react";
import NameScreen from "./components/NameScreen";
import RoomList from "./components/RoomList";
import ChatRoom from "./components/ChatRoom";
import RoomDialog from "./components/RoomDialog";
import { createRoom, getRoom, getMessages } from "./api";
import { useChatSocket } from "./useChatSocket";
import { mergeMessages } from "./utils";

// The backend has no "list my rooms" API, so this browser remembers them
function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [name, setName] = useState(() => load("chat.name", ""));
  const [rooms, setRooms] = useState(() =>
    load("chat.rooms", []).map((roomId) => ({ roomId, messages: [] }))
  );
  const [activeId, setActiveId] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("chat.name", JSON.stringify(name));
  }, [name]);

  useEffect(() => {
    localStorage.setItem("chat.rooms", JSON.stringify(rooms.map((room) => room.roomId)));
  }, [rooms]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  function addMessages(roomId, messages) {
    setRooms((current) =>
      current.map((room) =>
        room.roomId === roomId
          ? { ...room, messages: mergeMessages(room.messages, messages) }
          : room
      )
    );
  }

  // A live message arrived from /topic/rooms/{roomId}
  function receive(message) {
    addMessages(message.roomId, [message]);
  }

  const { connected, send } = useChatSocket({
    enabled: Boolean(name),
    roomIds: rooms.map((room) => room.roomId),
    onMessage: receive,
    onError: setToast,
  });

  // On first connect, and after every reconnect, fetch what we may have missed
  useEffect(() => {
    if (!connected) return;
    rooms.forEach(({ roomId }) => {
      getMessages(roomId)
        .then((messages) => addMessages(roomId, messages))
        .catch(() => {});
    });
    // Runs only when the connection state changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connected]);

  function openChat(roomId) {
    setActiveId(roomId);
    getMessages(roomId)
      .then((messages) => addMessages(roomId, messages))
      .catch(() => {});
  }

  // Throws on failure, so the dialog can show the error
  async function openRoom(roomId, mode) {
    if (mode === "create") await createRoom(roomId);
    else await getRoom(roomId);

    setRooms((current) =>
      current.some((room) => room.roomId === roomId)
        ? current
        : [{ roomId, messages: [] }, ...current]
    );
    setShowDialog(false);
    openChat(roomId);
  }

  if (!name) return <NameScreen onDone={setName} />;

  const activeRoom = rooms.find((room) => room.roomId === activeId);

  return (
    <div className={activeRoom ? "shell chat-open" : "shell"}>
      <RoomList
        name={name}
        rooms={rooms}
        activeId={activeId}
        onOpen={openChat}
        onNew={() => setShowDialog(true)}
      />

      {activeRoom ? (
        <ChatRoom
          key={activeRoom.roomId}
          room={activeRoom}
          name={name}
          connected={connected}
          onBack={() => setActiveId(null)}
          onSend={(content) => send(activeRoom.roomId, name, content)}
        />
      ) : (
        <section className="empty">
          <div className="empty-icon">💬</div>
          <h2>Select a room</h2>
          <p>Or create a new one to start chatting.</p>
        </section>
      )}

      {showDialog && (
        <RoomDialog onClose={() => setShowDialog(false)} onSubmit={openRoom} />
      )}

      {toast && (
        <div className="toast" role="alert">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
