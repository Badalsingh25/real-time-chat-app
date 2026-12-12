// Change the address with VITE_API_URL when you deploy
const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

async function request(path, options) {
  let response;
  try {
    response = await fetch(BASE + path, options);
  } catch {
    throw new Error("Cannot reach the server. Is the backend running?");
  }

  // Every backend response uses the ApiResponse shape: { success, message, data }
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(body?.message ?? "Something went wrong");
  return body.data;
}

export const createRoom = (roomId) =>
  request("/api/v1/rooms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ roomId }),
  });

export const getRoom = (roomId) =>
  request(`/api/v1/rooms/${encodeURIComponent(roomId)}`);

export const getMessages = (roomId, page = 0, size = 50) =>
  request(`/api/v1/rooms/${encodeURIComponent(roomId)}/messages?page=${page}&size=${size}`);