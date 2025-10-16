'use client';

import Link from 'next/link';
import { Sparkles, Award, Zap, Users, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAccount } from 'wagmi';
import SocialLogin from '@/components/SocialLogin';
import MegaETHRealtimeWidget from '@/components/MegaETHRealtimeWidget';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const features = [
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: 'AI-Powered Picks',
    description: 'Daily curated token and NFT recommendations with sentiment analysis',
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: 'Badge System',
    description: 'Unlock achievements, earn XP, and climb the leaderboards',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Real-time Updates',
    description: 'MegaETH WebSocket integration for instant market data',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Community Hub',
    description: 'Connect, share, and grow with fellow MegaETH enthusiasts',
  },
];

const quickLinks = [
  { name: 'Claim Faucet', href: '/faucet', color: 'from-[#ffb7c5] to-[#ffcfe1]' },
  { name: 'View Tokens', href: '/tokens', color: 'from-[#00d9ff] to-[#b857ff]' },
  { name: 'Explore NFTs', href: '/nfts', color: 'from-[#b857ff] to-[#ffb7c5]' },
  { name: 'Ecosystem', href: '/ecosystem', color: 'from-[#ffcfe1] to-[#00d9ff]' },
];

export default function Home() {
  const { address, isConnected } = useAccount();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold font-[var(--font-poppins)]">
                <span className="bg-gradient-to-r from-[#ffb7c5] via-[#b857ff] to-[#00d9ff] bg-clip-text text-transparent">
                  Welcome to RabbitRelay
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-[#ffcfe1] font-medium">
                Your LoFi Tokyo Portal to MegaETH
              </p>
              <p className="text-lg text-[#f6f6f9]/80 max-w-2xl mx-auto">
                Discover, trade, and explore the MegaETH ecosystem with AI-powered insights,
                gamified achievements, and real-time blockchain data
              </p>
            </div>

            {!isConnected && (
              <div className="glass-card inline-block px-6 py-3">
                <p className="text-sm text-[#ffb7c5]">
                  🎌 Connect your wallet to unlock your journey
                </p>
              </div>
            )}

            {/* Quick Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8">
              {quickLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                >
                  <Link
                    href={link.href}
                    className="block glass-card p-6 text-center group hover:scale-105 transition-transform"
                  >
                    <div
                      className={`text-lg font-semibold bg-gradient-to-r ${link.color} bg-clip-text text-transparent`}
                    >
                      {link.name}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center pt-6">
              <SocialLogin />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold font-[var(--font-poppins)] bg-gradient-to-r from-[#ffb7c5] to-[#b857ff] bg-clip-text text-transparent mb-4">
              Why RabbitRelay?
            </h2>
            <p className="text-lg text-[#f6f6f9]/70">
              The most surreal way to experience MegaETH
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                viewport={{ once: true }}
                className="glass-card p-6 space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ffb7c5] to-[#b857ff] flex items-center justify-center text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#ffb7c5]">
                  {feature.title}
                </h3>
                <p className="text-[#f6f6f9]/70">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Realtime Widget */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <MegaETHRealtimeWidget />
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-[#ffb7c5] mb-2">100+</div>
                <div className="text-[#f6f6f9]/70">Active Users</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#00d9ff] mb-2">50+</div>
                <div className="text-[#f6f6f9]/70">Tokens Listed</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#b857ff] mb-2">25+</div>
                <div className="text-[#f6f6f9]/70">NFT Collections</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#ffcfe1] mb-2">1000+</div>
                <div className="text-[#f6f6f9]/70">Badges Earned</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 mb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-poppins)] text-[#ffb7c5]">
              Ready to Hop In?
            </h2>
            <p className="text-lg text-[#f6f6f9]/80 max-w-2xl mx-auto">
              Join the most vibrant community on MegaETH. Start earning badges, climbing leaderboards,
              and discovering the future of fast blockchain technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href="/faucet"
                className="px-8 py-4 bg-gradient-to-r from-[#ffb7c5] to-[#b857ff] rounded-xl font-semibold text-white hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                Get Started
              </Link>
              <Link
                href="/ecosystem"
                className="px-8 py-4 glass-card rounded-xl font-semibold text-[#ffb7c5] hover:bg-white/15 transition-all flex items-center justify-center gap-2"
              >
                Explore Ecosystem
                <ExternalLink size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
