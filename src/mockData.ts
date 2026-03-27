import { User, Bottle } from './types';

export const MOCK_USERS: User[] = [
  {
    id: 'user1',
    nickname: 'OceanExplorer',
    avatar: 'https://picsum.photos/seed/user1/200',
    country: '🇨🇳 China',
    medals: ['🥇 First Wave', '🐚 Shell Collector'],
    bottleCount: 12,
  },
  {
    id: 'user2',
    nickname: 'StarfishDreamer',
    avatar: 'https://picsum.photos/seed/user2/200',
    country: '🇩🇪 Germany',
    medals: ['✨ Dreamer'],
    bottleCount: 5,
  },
  {
    id: 'user3',
    nickname: 'CoralKing',
    avatar: 'https://picsum.photos/seed/user3/200',
    country: '🇯🇵 Japan',
    medals: ['🌊 Deep Diver'],
    bottleCount: 24,
  }
];

export const MOCK_BOTTLES: Bottle[] = [
  {
    id: 'b1',
    senderId: 'user1',
    content: '雷猴啊，我是来自中国的靓仔啊 🌟',
    timestamp: Date.now() - 100000,
    type: 'text',
    comments: [],
    isRevealed: false,
  },
  {
    id: 'b2',
    senderId: 'user2',
    content: 'Greetings from Europe! Hope you have a wonderful day.',
    timestamp: Date.now() - 500000,
    type: 'text',
    comments: [],
    isRevealed: false,
  },
  {
    id: 'b3',
    senderId: 'user3',
    content: 'Looking for someone to talk about marine biology.',
    timestamp: Date.now() - 1000000,
    type: 'text',
    comments: [],
    isRevealed: false,
  },
  {
    id: 'b4',
    senderId: 'user1',
    content: 'Anyone else excited for the summer?',
    timestamp: Date.now() - 2000000,
    type: 'text',
    comments: [],
    isRevealed: false,
  }
];
