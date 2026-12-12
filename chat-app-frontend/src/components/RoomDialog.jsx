import { useState } from "react";

// Same rules as CreateRoomRequest in the backend
const ROOM_ID_RULE = /^[A-Za-z0-9_-]{3,50}$/;

function RoomDialog({ onClose, onSubmit }) {
  const [roomId, setRoomId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(mode) {
    if (!ROOM_ID_RULE.test(roomId)) {
      setError("Use 3 to 50 letters, numbers, - or _");
      return;
    }
    setLoading(true);
    try {
      await onSubmit(roomId, mode);
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <form
        className="dialog"
        onSubmit={(e) => {
          e.preventDefault();
          submit("join");
        }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
      >
        <h2>Join or create a room</h2>
        <input
          aria-label="Room id"
          placeholder="e.g. java-room"
          value={roomId}
          maxLength={50}
          autoFocus
          onChange={(e) => {
            setRoomId(e.target.value);
            setError("");
          }}
        />
        {error && <small role="alert">{error}</small>}
        <button className="primary" disabled={loading}>
          {loading ? "Please wait..." : "Join room"}
        </button>
        <button
          type="button"
          className="secondary"
          disabled={loading}
          onClick={() => submit("create")}
        >
          Create new room
        </button>
        <button type="button" className="link" onClick={onClose}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default RoomDialog;