export interface User {
  id: string;
  nickname: string;
  avatar: string;
  country: string;
  medals: string[];
  bottleCount: number;
}

export interface Comment {
  id: string;
  senderId: string;
  content: string;
  timestamp: number;
}

export interface Bottle {
  id: string;
  senderId: string;
  content: string;
  timestamp: number;
  type: 'text' | 'image';
  comments: Comment[];
  isRevealed: boolean; // Whether anonymity is lifted between sender and a specific replier
}

export interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: number;
}

export interface Chat {
  id: string;
  participants: [string, string];
  messages: ChatMessage[];
  bottleId: string;
}
