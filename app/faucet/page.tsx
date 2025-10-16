'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplet, CheckCircle, Loader, ExternalLink } from 'lucide-react';
import { useAccount } from 'wagmi';
import { useMegaETHBalance } from '@/hooks/useMegaETHBalance';

export default function FaucetPage() {
  const { address, isConnected } = useAccount();
  const { data: balance, refetch } = useMegaETHBalance(address);
  const [claiming, setClaiming] = useState(false);
  const [claimed, setClaimed] = useState(false);

  const handleClaim = async () => {
    if (!address) return;
    
    setClaiming(true);
    // Simulate faucet claim
    setTimeout(() => {
      setClaiming(false);
      setClaimed(true);
      refetch();
      setTimeout(() => setClaimed(false), 5000);
    }, 2000);
  };

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 space-y-4"
        >
          <div className="text-6xl mb-4">💧</div>
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-poppins)] bg-gradient-to-r from-[#ffb7c5] via-[#b857ff] to-[#00d9ff] bg-clip-text text-transparent">
            MegaETH Faucet
          </h1>
          
          <p className="text-lg text-[#f6f6f9]/70 max-w-2xl mx-auto">
            Get testnet ETH to start exploring the MegaETH ecosystem
          </p>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-card p-8 md:p-12 space-y-6"
        >
          {!isConnected ? (
            <div className="text-center py-12 space-y-4">
              <Droplet className="w-16 h-16 mx-auto text-[#ffb7c5]" />
              <h2 className="text-2xl font-bold text-[#ffb7c5]">
                Connect Your Wallet
              </h2>
              <p className="text-[#f6f6f9]/70">
                Please connect your wallet to claim testnet ETH
              </p>
            </div>
          ) : (
            <>
              {/* Balance Display */}
              <div className="text-center py-8 space-y-4">
                <div className="text-sm text-[#f6f6f9]/50">Your Balance</div>
                <div className="text-4xl font-bold text-[#ffb7c5]">
                  {balance ? (parseInt(balance, 16) / 1e18).toFixed(4) : '0.0000'} ETH
                </div>
                <div className="text-xs text-[#f6f6f9]/50">
                  Address: {address?.slice(0, 6)}...{address?.slice(-4)}
                </div>
              </div>

              {/* Claim Button */}
              <div className="space-y-4">
                <button
                  onClick={handleClaim}
                  disabled={claiming || claimed}
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#ffb7c5] to-[#b857ff] rounded-xl font-semibold text-white hover:shadow-xl hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 text-lg"
                >
                  {claiming && <Loader className="w-5 h-5 animate-spin" />}
                  {claimed && <CheckCircle className="w-5 h-5" />}
                  {claiming ? 'Claiming...' : claimed ? 'Claimed!' : 'Claim 0.1 ETH'}
                </button>

                <p className="text-xs text-center text-[#f6f6f9]/50">
                  You can claim once every 24 hours
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6 border-t border-white/10">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#00d9ff] mb-1">0</div>
                  <div className="text-xs text-[#f6f6f9]/50">Claims Today</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#b857ff] mb-1">0</div>
                  <div className="text-xs text-[#f6f6f9]/50">Total Claims</div>
                </div>
                <div className="text-center col-span-2 md:col-span-1">
                  <div className="text-2xl font-bold text-[#ffcfe1] mb-1">0</div>
                  <div className="text-xs text-[#f6f6f9]/50">Streak Days</div>
                </div>
              </div>
            </>
          )}
        </motion.div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="glass-card p-6 space-y-3"
          >
            <h3 className="text-lg font-bold text-[#ffb7c5]">
              🎯 Earn Badges
            </h3>
            <p className="text-sm text-[#f6f6f9]/70">
              Build streaks to unlock "Hydrated Hopper" (7 days) and "Endless Stream" (30 days) badges!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="glass-card p-6 space-y-3"
          >
            <h3 className="text-lg font-bold text-[#00d9ff]">
              🔗 Other Faucets
            </h3>
            <a
              href="https://faucet.megaeth.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#f6f6f9]/70 hover:text-[#ffb7c5] transition-colors flex items-center gap-2"
            >
              Visit Official MegaETH Faucet
              <ExternalLink size={14} />
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
