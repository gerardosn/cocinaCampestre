export type ChatMessage = {
  id: string;
  role: 'user' | 'bot' | 'system';
  content: string;
};
