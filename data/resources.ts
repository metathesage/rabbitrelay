export type Resource = {
  title: string;
  icon: string;
  category: string;
  url: string;
  description: string;
};

export const resources: Resource[] = [
  {
    title: 'MegaETH Faucet',
    icon: '💧',
    category: 'Essentials',
    url: 'https://faucet.megaeth.com',
    description: 'Get testnet ETH instantly to start building and testing.',
  },
  {
    title: 'MegaETH Explorer',
    icon: '🔍',
    category: 'Tools',
    url: 'https://www.megaexplorer.xyz',
    description: 'Track transactions, contracts, and stats across MegaETH.',
  },
  {
    title: 'MegaETH Bridge',
    icon: '🌉',
    category: 'Infrastructure',
    url: 'https://bridge.megaeth.com',
    description: 'Bridge assets between MegaETH and other EVM chains.',
  },
  {
    title: 'MegaETH Docs',
    icon: '📚',
    category: 'Documentation',
    url: 'https://docs.megaeth.com',
    description: 'Comprehensive guides for developers building on MegaETH.',
  },
  {
    title: 'MegaETH Discord',
    icon: '💬',
    category: 'Community',
    url: 'https://discord.gg/megaeth',
    description: 'Join the MegaETH builders and community hangout.',
  },
  {
    title: 'RabbitRelay Guide',
    icon: '🐰',
    category: 'Guides',
    url: '/news',
    description: 'Learn how to maximize XP, streaks, and badges on RabbitRelay.',
  },
];
