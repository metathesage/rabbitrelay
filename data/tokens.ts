export type Token = {
  name: string;
  symbol: string;
  logoUrl: string;
  priceUsd: number;
  change24h: number;
  dexUrl: string;
  tags: string[];
  sentiment: 'bullish' | 'neutral' | 'bearish';
  sparkline: number[];
};

export const tokens: Token[] = [
  {
    name: 'MegaCarrot',
    symbol: 'CARROT',
    logoUrl: '/images/tokens/carrot.svg',
    priceUsd: 1.23,
    change24h: 12.4,
    dexUrl: 'https://testnet.megaeth.com/#5?ref=rabbitrelay',
    tags: ['featured', 'ai-pick'],
    sentiment: 'bullish',
    sparkline: [1.1, 1.05, 1.2, 1.25, 1.23],
  },
  {
    name: 'FujiFlow',
    symbol: 'FUJI',
    logoUrl: '/images/tokens/fuji.svg',
    priceUsd: 0.87,
    change24h: -4.2,
    dexUrl: 'https://testnet.megaeth.com/#5?ref=rabbitrelay',
    tags: ['dex', 'trending'],
    sentiment: 'neutral',
    sparkline: [0.92, 0.9, 0.88, 0.86, 0.87],
  },
  {
    name: 'NeonBeat',
    symbol: 'NEON',
    logoUrl: '/images/tokens/neon.svg',
    priceUsd: 4.56,
    change24h: 22.1,
    dexUrl: 'https://testnet.megaeth.com/#5?ref=rabbitrelay',
    tags: ['music', 'gaming'],
    sentiment: 'bullish',
    sparkline: [3.8, 4.0, 4.2, 4.7, 4.56],
  },
  {
    name: 'SakuraPulse',
    symbol: 'SAKURA',
    logoUrl: '/images/tokens/sakura.svg',
    priceUsd: 2.98,
    change24h: 5.6,
    dexUrl: 'https://testnet.megaeth.com/#5?ref=rabbitrelay',
    tags: ['ai', 'defi'],
    sentiment: 'bullish',
    sparkline: [2.4, 2.6, 2.7, 2.9, 2.98],
  },
];
