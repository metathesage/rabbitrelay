'use client';

import { motion } from 'framer-motion';
import { Award, TrendingUp, Flame } from 'lucide-react';
import { badges } from '@/data/badges';
import { useAccount } from 'wagmi';
import { use } from 'react';

export default function ProfilePage({ params }: { params: Promise<{ wallet: string }> }) {
  const resolvedParams = use(params);
  const { address } = useAccount();
  const isOwnProfile = address?.toLowerCase() === resolvedParams.wallet.toLowerCase();

  const rarityColors = {
    common: 'from-gray-400 to-gray-500',
    rare: 'from-blue-400 to-purple-500',
    legendary: 'from-yellow-400 to-orange-500',
  };

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#ffb7c5] to-[#b857ff] flex items-center justify-center text-4xl">
              🐰
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-[#ffb7c5] mb-2">
                {isOwnProfile ? 'Your Profile' : 'Explorer Profile'}
              </h1>
              <p className="text-sm text-[#f6f6f9]/50 mb-4">
                {resolvedParams.wallet}
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#ffb7c5]" />
                  <span className="text-[#f6f6f9]">5 Badges</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#00d9ff]" />
                  <span className="text-[#f6f6f9]">1,250 XP</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-[#b857ff]" />
                  <span className="text-[#f6f6f9]">3 Day Streak</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="glass-card p-6 text-center"
          >
            <div className="text-3xl font-bold text-[#ffb7c5] mb-1">12</div>
            <div className="text-sm text-[#f6f6f9]/70">Trades</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="glass-card p-6 text-center"
          >
            <div className="text-3xl font-bold text-[#00d9ff] mb-1">8</div>
            <div className="text-sm text-[#f6f6f9]/70">NFTs Viewed</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="glass-card p-6 text-center"
          >
            <div className="text-3xl font-bold text-[#b857ff] mb-1">15</div>
            <div className="text-sm text-[#f6f6f9]/70">Faucet Claims</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="glass-card p-6 text-center"
          >
            <div className="text-3xl font-bold text-[#ffcfe1] mb-1">#42</div>
            <div className="text-sm text-[#f6f6f9]/70">Leaderboard</div>
          </motion.div>
        </div>

        {/* Badges Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="glass-card p-8"
        >
          <h2 className="text-2xl font-bold text-[#ffb7c5] mb-6 flex items-center gap-2">
            <Award className="w-6 h-6" />
            Badges Earned
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {badges.slice(0, 5).map((badge, index) => (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + 0.1 * index, duration: 0.3 }}
                className="glass p-4 rounded-xl flex items-start gap-3 hover:scale-105 transition-transform"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${rarityColors[badge.rarity]} flex items-center justify-center text-2xl flex-shrink-0`}>
                  {badge.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-[#ffb7c5] mb-1">
                    {badge.name}
                  </h3>
                  <p className="text-xs text-[#f6f6f9]/60">
                    {badge.description}
                  </p>
                  <span className="text-xs text-[#f6f6f9]/40 mt-1 inline-block capitalize">
                    {badge.rarity}
                  </span>
                </div>
              </motion.div>
            ))}
            
            {/* Locked Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, duration: 0.3 }}
              className="glass p-4 rounded-xl flex items-start gap-3 opacity-40"
            >
              <div className="w-12 h-12 rounded-lg bg-gray-500 flex items-center justify-center text-2xl flex-shrink-0">
                🔒
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-[#f6f6f9] mb-1">
                  Keep Exploring
                </h3>
                <p className="text-xs text-[#f6f6f9]/60">
                  More badges to unlock
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
