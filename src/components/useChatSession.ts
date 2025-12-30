import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatMessage } from "../types/chat";
import { fetchHistory, sendMessage } from "../services/chatApi";

/**
 * Custom React hook to manage chat session, messages, and sessionId.
 * Handles loading, error, and message state for a chat session.
 *
 * @returns {
 *   messages: ChatMessage[];
 *   loading: boolean;
 *   error: string | null;
 *   handleSend: (message: string) => Promise<void>;
 *   handleNewChat: () => void;
 * }
 */
export function useChatSession() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sessionIdRef = useRef<string | null>(localStorage.getItem("sessionId"));

  // Load history on mount
  useEffect(() => {
    if (!sessionIdRef.current) return;
    fetchHistory(sessionIdRef.current)
      .then(setMessages)
      .catch(() => setError("Failed to load chat history"));
  }, []);

  // Send a message and update state
  const handleSend = useCallback(async (message: string) => {
    try {
      setLoading(true);
      setError(null);
      setMessages((prev) => [...prev, { sender: "user", content: message }]);
      const response = await sendMessage(message, sessionIdRef.current || undefined);
      if (!sessionIdRef.current) {
        localStorage.setItem("sessionId", response.sessionId);
        sessionIdRef.current = response.sessionId;
      }
      setMessages((prev) => [...prev, { sender: "ai", content: response.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  // Start a new chat session
  const handleNewChat = useCallback(() => {
    localStorage.removeItem("sessionId");
    sessionIdRef.current = null;
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    loading,
    error,
    handleSend,
    handleNewChat,
  };
}