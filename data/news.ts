export type Announcement = {
  title: string;
  date: string;
  excerpt: string;
  externalUrl: string;
};

export const announcements: Announcement[] = [
  {
    title: 'RabbitRelay Launches MegaETH Integration',
    date: '2024-10-15',
    excerpt: 'Real-time WebSocket data now powers AI sentiment, badges, and leaderboards with near-instant updates.',
    externalUrl: 'https://testnet.megaeth.com/#5',
  },
  {
    title: 'Introducing AI Picks & Mega Scores',
    date: '2024-10-12',
    excerpt: 'Daily AI-generated picks highlight top tokens and NFTs with RabbitRelay sentiment overlays.',
    externalUrl: 'https://blog.rabbitrelay.xyz/ai-picks',
  },
  {
    title: 'Badge Art Sneak Peek: Neon Rabbits',
    date: '2024-10-08',
    excerpt: 'Check out the 16-bit Tokyo-inspired badge art created exclusively for RabbitRelay explorers.',
    externalUrl: 'https://blog.rabbitrelay.xyz/badges',
  },
];
