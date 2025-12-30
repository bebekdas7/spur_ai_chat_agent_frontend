import { Chat } from "./components/Chat";
import { ErrorBoundary } from "./components/ErrorBoundary";

function App() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-neutral-950 px-8 py-10 md:px-16 lg:px-24">
      {/* Gradient background overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_0%,rgba(59,130,246,0.16),transparent_55%),radial-gradient(100%_120%_at_100%_0%,rgba(236,72,153,0.12),transparent_45%),linear-gradient(135deg,rgba(15,23,42,0.1),rgba(148,163,184,0.05))]" />
      <main className="relative z-10 grid w-full max-w-[1100px] gap-8 md:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <header className="flex flex-col gap-4 text-left text-white md:gap-6">
          <span className="w-fit rounded-full bg-sky-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-sky-400">
            Spur AI
          </span>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Chat with your AI copilot
          </h1>
          <p className="max-w-[38ch] text-base leading-relaxed text-slate-300 md:text-lg">
            Ask questions, ideate faster, and stay in flow with a responsive
            chat experience tailored for modern teams.
          </p>
        </header>
        <ErrorBoundary>
          <Chat />
        </ErrorBoundary>
      </main>
    </div>
  );
}

export default App;
