export type Sender = "user" | "ai";

export interface ChatMessage {
  sender: Sender;
  content: string;
}

export interface ChatHistoryResponse {
  messages: ChatMessage[];
}

export interface SendMessageResponse {
  reply: string;
  sessionId: string;
}
