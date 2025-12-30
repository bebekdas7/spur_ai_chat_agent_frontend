import type { ChatMessage } from "../types/chat";

/**
 * MessageBubble displays a single chat message.
 * @param sender - Who sent the message (user or ai)
 * @param content - The message content
 */
export function MessageBubble({ sender, content }: ChatMessage) {
  const isUser = sender === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[70%] whitespace-pre-wrap break-words px-4 py-3 text-sm leading-relaxed shadow-[0_10px_20px_rgba(15,23,42,0.12)] ${
          isUser
            ? "rounded-2xl rounded-br-sm bg-gradient-to-br from-sky-600 to-indigo-600 text-white"
            : "rounded-2xl rounded-bl-sm border border-slate-200/80 bg-white/90 text-slate-900"
        }`}
      >
        {content}
      </div>
    </div>
  );
}
