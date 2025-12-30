import { useState, type KeyboardEvent } from "react";

/**
 * Props for ChatInput component.
 * @property onSend - Callback to send a message string.
 * @property disabled - Whether the input is disabled.
 */
interface ChatInputProps {
  /** Callback to send a message string. */
  onSend: (message: string) => void;
  /** Whether the input is disabled. */
  disabled?: boolean;
}

/**
 * ChatInput component for entering and sending chat messages.
 */
export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState("");
  const MAX_LENGTH = 500;
  const currentLength = value.length;
  const isOverLimit = currentLength > MAX_LENGTH;

  /**
   * Handle sending the message if not empty.
   */
  function handleSend() {
    const trimmed = value.trim();
    if (!trimmed || isOverLimit) {
      return;
    }
    onSend(trimmed);
    setValue("");
  }

  /**
   * Handle Enter key to send message, Shift+Enter for newline.
   */
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  const isDisabled = disabled || value.trim().length === 0 || isOverLimit;

  return (
    <div className="flex flex-col gap-2">
      {isOverLimit && (
        <div className="text-sm text-red-600 font-medium px-1">
          Message cannot exceed 500 characters ({currentLength}/500)
        </div>
      )}
      <div className="flex items-end gap-3 rounded-[22px] border border-slate-200/70 bg-white/95 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
        <textarea
          className="max-h-36 min-h-[2.2rem] flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-2 text-base leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200/60 transition disabled:cursor-not-allowed"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
          disabled={disabled}
          rows={1}
          aria-label="Chat message input"
        />
        <button
          type="button"
          className="rounded-full bg-sky-600 px-5 py-2.5 text-base font-semibold text-white shadow-[0_12px_24px_rgba(37,99,235,0.35)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_24px_rgba(37,99,235,0.4)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
          onClick={handleSend}
          disabled={isDisabled}
          aria-label="Send message"
        >
          Send
        </button>
      </div>
    </div>
  );
}
