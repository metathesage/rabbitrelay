'use client';

import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Users, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { nftCollections } from '@/data/nfts';
import { fetchRaribleTrendingCollections, RaribleCollection } from '@/lib/rarible';

export default function NFTsPage() {
  const [raribleCollections, setRaribleCollections] = useState<RaribleCollection[]>([]);

  useEffect(() => {
    fetchRaribleTrendingCollections().then(setRaribleCollections);
  }, []);

  const collections = useMemo(() => {
    if (raribleCollections.length === 0) {
      return nftCollections;
    }

    return raribleCollections.map((collection) => ({
      name: collection.name,
      coverUrl: collection.image ?? '/images/nfts/placeholder.svg',
      floorEth: collection.floorPrice ? parseFloat(collection.floorPrice) : 0,
      owners: collection.items,
      volume24hEth: collection.totalVolume ? parseFloat(collection.totalVolume) : 0,
      marketUrl: `https://rarible.com/${collection.id}`,
      tags: ['Trending', 'Rarible', 'MegaETH'],
    }));
  }, [raribleCollections]);

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-poppins)] bg-gradient-to-r from-[#ffb7c5] via-[#b857ff] to-[#00d9ff] bg-clip-text text-transparent">
            NFT Collections
          </h1>
          
          <p className="text-lg text-[#f6f6f9]/70 max-w-2xl mx-auto">
            Explore pixel-perfect NFTs on MegaETH - where art meets ultra-speed
          </p>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((collection, index) => (
            <motion.div
              key={`${collection.name}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              className="glass-card overflow-hidden group hover:scale-105 transition-transform"
            >
              {/* Cover Image */}
              <div className="aspect-square bg-gradient-to-br from-[#ffb7c5] to-[#b857ff] relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-6xl">
                  {collection.name[0]}
                </div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all" />
              </div>

              {/* Info */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-[#ffb7c5] mb-2">
                    {collection.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {collection.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-md bg-white/5 text-[#f6f6f9]/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-white/10">
                  <div>
                    <div className="text-xs text-[#f6f6f9]/50 mb-1">Floor</div>
                    <div className="text-lg font-bold text-[#00d9ff]">
                      {collection.floorEth.toFixed(2)} ETH
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#f6f6f9]/50 mb-1">24h Volume</div>
                    <div className="text-lg font-bold text-[#b857ff] flex items-center gap-1">
                      <TrendingUp size={16} />
                      {collection.volume24hEth.toFixed(2)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-[#f6f6f9]/60">
                    <Users size={16} />
                    {collection.owners} owners
                  </div>
                  <a
                    href={collection.marketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gradient-to-r from-[#ffb7c5] to-[#b857ff] rounded-lg font-semibold text-white text-sm hover:shadow-xl transition-all inline-flex items-center gap-2"
                  >
                    View
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
