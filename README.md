# Spur AI Chat Frontend

This is the frontend for the Spur AI Live Chat Agent take-home assignment. It provides a modern, responsive chat UI that communicates with the backend to simulate a customer support agent powered by a real LLM (OpenAI).

## Features

- Modern, mobile-friendly chat interface
- Scrollable message list with clear distinction between user and AI messages
- Input box with send button (supports Enter to send, Shift+Enter for newline)
- Auto-scrolls to the latest message
- Disabled send button while request is in flight
- "Agent is typing…" indicator
- Robust error handling and accessible UI
- Session persistence (reload restores chat history)
- Built with React 19, TypeScript, Vite, and Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 20+
- Backend server running (see backend/README.md)

### Setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Start the development server:
   ```sh
   npm run dev
   ```
3. The app will be available at http://localhost:5173 (or as shown in your terminal).

### Environment Variables

- VITE_API_BASE_URL=http://localhost:3000

## Project Structure

- `src/`
  - `components/` – Chat UI components (Chat, ChatInput, MessageBubble, ErrorBoundary, useChatSession)
  - `services/` – API client for chat backend
  - `types/` – TypeScript types for chat messages
  - `App.tsx` – Main app shell and layout
  - `index.css` – Tailwind and global styles

## Architecture Overview

- **State Management:** Chat state and session logic are encapsulated in a custom React hook (`useChatSession`).
- The session ID returned by the backend is persisted in localStorage to restore chat history on reload.
- **UI:** All styling is done with Tailwind CSS utility classes for consistency and maintainability.
- **Error Handling:** The app uses an ErrorBoundary for robust error UX and displays user-friendly error messages.
- **Accessibility:** The UI uses semantic HTML, ARIA attributes, and keyboard navigation best practices.

## How It Works

- The user types a message and sends it to the backend via the chat API.
- The backend responds with an AI-generated reply and a session ID.
- The frontend displays the conversation, manages session state, and handles loading/errors.

### Backend API Contract

The frontend communicates with the backend via:

POST /chat/message  
Payload:
{
"message": string,
"sessionId"?: string
}

Response:
{
"reply": string,
"sessionId": string
}

## Customization

- To change the backend API URL, edit `src/services/chatApi.ts`.
- To adjust the system prompt or LLM provider, update the backend configuration.

## If I Had More Time…

- Add end-to-end and unit tests for all components and hooks
- Add mobile PWA support and push notifications
- Add user avatars and message timestamps
- Add support for rich message types (links, quick replies) to better mirror real support chat UX
- Further accessibility and performance optimizations

## License

MIT
