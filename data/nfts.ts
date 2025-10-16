export type NFTCollection = {
  name: string;
  coverUrl: string;
  floorEth: number;
  owners: number;
  volume24hEth: number;
  marketUrl: string;
  tags: string[];
};

export const nftCollections: NFTCollection[] = [
  {
    name: 'Sakura Spirits',
    coverUrl: '/images/nfts/sakura-spirits.jpg',
    floorEth: 0.45,
    owners: 1200,
    volume24hEth: 120,
    marketUrl: 'https://testnet.megaeth.com/#5',
    tags: ['Art', 'AI', 'Featured'],
  },
  {
    name: 'Neon Rabbits',
    coverUrl: '/images/nfts/neon-rabbits.jpg',
    floorEth: 0.33,
    owners: 890,
    volume24hEth: 96,
    marketUrl: 'https://testnet.megaeth.com/#5',
    tags: ['Collectibles', 'Pixel', 'Badge'],
  },
  {
    name: 'Fuji Nights',
    coverUrl: '/images/nfts/fuji-nights.jpg',
    floorEth: 0.22,
    owners: 650,
    volume24hEth: 70,
    marketUrl: 'https://testnet.megaeth.com/#5',
    tags: ['Photography', 'LoFi', 'Limited'],
  },
  {
    name: 'Cyber Lanterns',
    coverUrl: '/images/nfts/cyber-lanterns.jpg',
    floorEth: 0.18,
    owners: 540,
    volume24hEth: 65,
    marketUrl: 'https://testnet.megaeth.com/#5',
    tags: ['Cyberpunk', 'Sound', 'Interactive'],
  },
];
