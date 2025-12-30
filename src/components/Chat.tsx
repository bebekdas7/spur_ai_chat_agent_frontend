import { useRef, useEffect } from "react";
import { useChatSession } from "./useChatSession";
import { MessageBubble } from "./MessageBubble";
import { ChatInput } from "./ChatInput";

export function Chat() {
  const { messages, loading, error, handleSend, handleNewChat } = useChatSession();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const showEmptyState = messages.length === 0 && !loading;

  return (
    <section className="relative flex h-[clamp(520px,72vh,640px)] w-full max-w-[520px] flex-col gap-5 rounded-[28px] border border-slate-200/60 bg-white/90 p-6 shadow-[0_24px_48px_rgba(15,23,42,0.12)] backdrop-blur-xl md:gap-6 md:p-7">
      <header className="flex items-center justify-between gap-4 text-slate-600">
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600">
          <span
            className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-sky-300 to-sky-600 shadow-[0_0_0_6px_rgba(59,130,246,0.15)]"
            aria-hidden
          />
          <span>Live conversation</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden text-xs font-medium text-slate-500 md:block">
            Shift + Enter for a new line
          </span>
          <button
            type="button"
            className="rounded-full bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
            onClick={handleNewChat}
            disabled={loading}
            title="Start a new chat"
          >
            New Chat
          </button>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto pr-1">
        {showEmptyState ? (
          <div className="mx-auto max-w-xs rounded-2xl border border-slate-200/60 bg-slate-50/80 p-8 text-center text-slate-600">
            <h2 className="mb-3 text-lg font-semibold text-slate-900">
              Start the conversation
            </h2>
            <p className="text-sm leading-relaxed">
              Ask for summaries, explore ideas, or draft content with Spur AI.
            </p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <MessageBubble key={`${msg.sender}-${index}`} {...msg} />
          ))
        )}

        {loading && (
          <div
            className="inline-flex items-center gap-2 self-start rounded-2xl bg-slate-200/80 px-4 py-2 text-xs font-medium text-slate-700"
            aria-live="polite"
            aria-label="Spur AI is typing"
          >
            <span className="h-2 w-2 animate-bounce rounded-full bg-sky-500" />
            <span
              className="h-2 w-2 animate-bounce rounded-full bg-sky-500"
              style={{ animationDelay: "0.2s" }}
            />
            <span
              className="h-2 w-2 animate-bounce rounded-full bg-sky-500"
              style={{ animationDelay: "0.4s" }}
            />
            <span className="text-xs font-medium text-slate-600">
              Spur AI is typing
            </span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {error && (
        <div
          className="rounded-xl bg-red-100 px-4 py-2 text-sm font-medium text-red-700"
          role="alert"
        >
          {error}
        </div>
      )}

      <ChatInput onSend={handleSend} disabled={loading} />
    </section>
  );
}
