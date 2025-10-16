'use client';

import { ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const ecosystemProjects = [
  {
    name: 'MegaSwap',
    category: 'DEX',
    description: 'The fastest decentralized exchange on MegaETH with instant swaps and minimal slippage.',
    url: 'https://testnet.megaeth.com/#5',
    tags: ['DeFi', 'Trading', 'Liquidity'],
    color: 'from-[#ffb7c5] to-[#ffcfe1]',
    icon: '🔄',
  },
  {
    name: 'MegaLaunch',
    category: 'Launchpad',
    description: 'Premier token launchpad for new projects building on MegaETH\'s ultra-fast infrastructure.',
    url: 'https://testnet.megaeth.com/#5',
    tags: ['Launch', 'IDO', 'Staking'],
    color: 'from-[#00d9ff] to-[#b857ff]',
    icon: '🚀',
  },
  {
    name: 'MegaNFT',
    category: 'NFT Marketplace',
    description: 'Discover and trade NFTs with gas fees so low, you\'ll forget they exist.',
    url: 'https://testnet.megaeth.com/#5',
    tags: ['NFT', 'Art', 'Collectibles'],
    color: 'from-[#b857ff] to-[#ffb7c5]',
    icon: '🎨',
  },
  {
    name: 'MegaBridge',
    category: 'Bridge',
    description: 'Seamlessly bridge assets between MegaETH and other chains in seconds.',
    url: 'https://testnet.megaeth.com/#5',
    tags: ['Bridge', 'Cross-chain', 'Transfer'],
    color: 'from-[#ffcfe1] to-[#00d9ff]',
    icon: '🌉',
  },
  {
    name: 'MegaFi',
    category: 'Lending',
    description: 'Lend and borrow assets with real-time interest rate updates.',
    url: 'https://testnet.megaeth.com/#5',
    tags: ['Lending', 'Borrowing', 'Yield'],
    color: 'from-[#ffb7c5] to-[#b857ff]',
    icon: '💰',
  },
  {
    name: 'MegaGame',
    category: 'Gaming',
    description: 'Next-gen blockchain gaming with instant transactions and true ownership.',
    url: 'https://testnet.megaeth.com/#5',
    tags: ['Gaming', 'Play-to-Earn', 'NFT'],
    color: 'from-[#00d9ff] to-[#ffb7c5]',
    icon: '🎮',
  },
  {
    name: 'MegaDAO',
    category: 'Governance',
    description: 'Community-driven governance platform for MegaETH ecosystem projects.',
    url: 'https://testnet.megaeth.com/#5',
    tags: ['DAO', 'Governance', 'Voting'],
    color: 'from-[#b857ff] to-[#00d9ff]',
    icon: '🏛️',
  },
  {
    name: 'MegaOracle',
    category: 'Oracle',
    description: 'Real-time price feeds and off-chain data for MegaETH smart contracts.',
    url: 'https://testnet.megaeth.com/#5',
    tags: ['Oracle', 'Data', 'Feeds'],
    color: 'from-[#ffcfe1] to-[#b857ff]',
    icon: '🔮',
  },
  {
    name: 'MegaSocial',
    category: 'Social',
    description: 'Decentralized social network powered by MegaETH\'s speed.',
    url: 'https://testnet.megaeth.com/#5',
    tags: ['Social', 'Community', 'Content'],
    color: 'from-[#ffb7c5] to-[#00d9ff]',
    icon: '💬',
  },
];

export default function EcosystemPage() {
  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 glass-card px-6 py-3 mb-4">
            <Sparkles className="w-5 h-5 text-[#ffb7c5]" />
            <span className="text-sm font-medium text-[#ffb7c5]">MegaETH Testnet Ecosystem</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-poppins)] bg-gradient-to-r from-[#ffb7c5] via-[#b857ff] to-[#00d9ff] bg-clip-text text-transparent">
            Explore the Ecosystem
          </h1>
          
          <p className="text-lg text-[#f6f6f9]/70 max-w-2xl mx-auto">
            Discover the fastest-growing ecosystem on MegaETH Testnet. From DeFi to NFTs, gaming to social,
            experience the future of ultra-fast blockchain applications.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-card p-8 mb-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-[#ffb7c5] mb-1">{ecosystemProjects.length}+</div>
              <div className="text-sm text-[#f6f6f9]/70">dApps</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#00d9ff] mb-1">$10M+</div>
              <div className="text-sm text-[#f6f6f9]/70">TVL</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#b857ff] mb-1">50K+</div>
              <div className="text-sm text-[#f6f6f9]/70">Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#ffcfe1] mb-1">1ms</div>
              <div className="text-sm text-[#f6f6f9]/70">Block Time</div>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {ecosystemProjects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
            >
              <div className="glass-card p-6 h-full flex flex-col space-y-4 group hover:scale-105 transition-transform">
                {/* Icon and Category */}
                <div className="flex items-start justify-between">
                  <div className="text-5xl mb-2">{project.icon}</div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full bg-gradient-to-r ${project.color} text-white`}>
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-xl font-bold text-[#ffb7c5] mb-2">
                    {project.name}
                  </h3>
                  <p className="text-sm text-[#f6f6f9]/70 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded-md bg-white/5 text-[#f6f6f9]/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="pt-2">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#00d9ff] hover:text-[#b857ff] transition-colors"
                  >
                    Visit Project
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Build on MegaETH CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="glass-card p-10 text-center space-y-4"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[#ffb7c5]">
            Building on MegaETH?
          </h2>
          <p className="text-[#f6f6f9]/70 max-w-2xl mx-auto">
            Join the fastest blockchain ecosystem. Get your project listed on RabbitRelay
            and reach thousands of early adopters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="https://testnet.megaeth.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-[#ffb7c5] to-[#b857ff] rounded-lg font-semibold text-white hover:shadow-xl hover:-translate-y-1 transition-all inline-flex items-center justify-center gap-2"
            >
              View Documentation
              <ExternalLink size={18} />
            </a>
            <Link
              href="/resources"
              className="px-6 py-3 glass-card rounded-lg font-semibold text-[#ffb7c5] hover:bg-white/15 transition-all"
            >
              Developer Resources
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
