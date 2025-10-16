export type Badge = {
  name: string;
  description: string;
  category: string;
  icon: string;
  rarity: 'common' | 'rare' | 'legendary';
};

export const badges: Badge[] = [
  {
    name: 'Relay OG',
    description: 'Joined RabbitRelay during the beta launch.',
    category: 'Onboarding / Identity',
    icon: '🛸',
    rarity: 'rare',
  },
  {
    name: 'First Hop',
    description: 'Logged in with wallet for the first time.',
    category: 'Onboarding / Identity',
    icon: '🐇',
    rarity: 'common',
  },
  {
    name: 'Mega Trader',
    description: 'Completed 10 trades via RabbitRelay ref links.',
    category: 'Trading & Tokens',
    icon: '💱',
    rarity: 'rare',
  },
  {
    name: 'AI Whisperer',
    description: '10+ interactions with AI analysis.',
    category: 'AI Picks & Sentiment',
    icon: '🤖',
    rarity: 'legendary',
  },
  {
    name: 'Hydrated Hopper',
    description: '7-day faucet streak.',
    category: 'Faucet & Streaks',
    icon: '💧',
    rarity: 'rare',
  },
  {
    name: 'Cherry Blossom Season',
    description: 'Active during spring event.',
    category: 'Seasonal / Thematic',
    icon: '🌸',
    rarity: 'legendary',
  },
];
