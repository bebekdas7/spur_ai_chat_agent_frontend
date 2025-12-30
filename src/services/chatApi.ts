import type { ChatMessage, SendMessageResponse } from "../types/chat";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

console.log("API_BASE:", API_BASE);

export async function sendMessage(
  message: string,
  sessionId?: string
): Promise<SendMessageResponse> {
  const res = await fetch(`${API_BASE}/chat/message`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, sessionId }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to send message");
  }

  return res.json();
}

export async function fetchHistory(
  sessionId: string
): Promise<ChatMessage[]> {
  const res = await fetch(
    `${API_BASE}/chat/history?sessionId=${sessionId}`
  );

  if (!res.ok) {
    throw new Error("Failed to load chat history");
  }

  const data = await res.json();
  return data.messages;
}
