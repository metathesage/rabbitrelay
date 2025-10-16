import axios from 'axios';

const RARIBLE_API_KEY =
  process.env.NEXT_PUBLIC_RARIBLE_API_KEY ?? 'a28dfe7e-46d2-4784-8ce2-f47494308fef';

export interface RaribleCollection {
  id: string;
  name: string;
  items: number;
  floorPrice: string | null;
  bestBid: string | null;
  totalVolume: string | null;
  image?: string;
}

export async function fetchRaribleTrendingCollections(limit = 4) {
  try {
    const { data } = await axios.get(
      `https://api.rarible.org/v0.1/collections?blockchains=MEGAETH&size=${limit}`,
      {
        headers: {
          'Content-Type': 'application/json',
          'X-API-KEY': RARIBLE_API_KEY,
        },
      }
    );

    return (data.collections ?? []).map((collection: any) => ({
      id: collection.id,
      name: collection.name ?? 'Unnamed Collection',
      items: collection.totalItems ?? 0,
      floorPrice: collection.floorPrice?.value,
      bestBid: collection.bestBid?.value,
      totalVolume: collection.volume?.value,
      image: collection.image,
    })) as RaribleCollection[];
  } catch (error) {
    console.error('Failed to fetch Rarible collections', error);
    return [];
  }
}
