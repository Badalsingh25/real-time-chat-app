import { useState } from "react";

function NameScreen({ onDone }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (value.trim()) onDone(value.trim());
  }

  return (
    <main className="welcome">
      <form className="welcome-card" onSubmit={handleSubmit}>
        <div className="empty-icon">💬</div>
        <h1>Welcome</h1>
        <p>What should people call you?</p>
        <input
          aria-label="Your name"
          placeholder="Your name"
          value={value}
          maxLength={50}
          autoFocus
          onChange={(e) => setValue(e.target.value)}
        />
        <button className="primary" disabled={!value.trim()}>
          Continue
        </button>
      </form>
    </main>
  );
}

export default NameScreen;
