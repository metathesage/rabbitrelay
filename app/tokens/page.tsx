'use client';

import { TrendingUp, TrendingDown, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { tokens } from '@/data/tokens';

const sentimentColors = {
  bullish: 'text-green-400',
  neutral: 'text-yellow-400',
  bearish: 'text-red-400',
};

const sentimentLabels = {
  bullish: '🟢 Bullish',
  neutral: '🟡 Neutral',
  bearish: '🔴 Bearish',
};

export default function TokensPage() {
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
          <div className="inline-flex items-center gap-2 glass-card px-6 py-3 mb-4">
            <Sparkles className="w-5 h-5 text-[#ffb7c5]" />
            <span className="text-sm font-medium text-[#ffb7c5]">AI-Powered Analysis</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-poppins)] bg-gradient-to-r from-[#ffb7c5] via-[#b857ff] to-[#00d9ff] bg-clip-text text-transparent">
            Top Tokens on MegaETH
          </h1>
          
          <p className="text-lg text-[#f6f6f9]/70 max-w-2xl mx-auto">
            Discover trending tokens with real-time data and AI sentiment analysis
          </p>
        </motion.div>

        {/* Tokens Grid */}
        <div className="space-y-4">
          {tokens.map((token, index) => (
            <motion.div
              key={token.symbol}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              className="glass-card p-6 hover:scale-[1.02] transition-transform"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Token Info */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ffb7c5] to-[#b857ff] flex items-center justify-center text-2xl">
                    {token.symbol[0]}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-[#ffb7c5]">{token.name}</h3>
                      <span className="text-sm text-[#f6f6f9]/50">{token.symbol}</span>
                      {token.tags.includes('ai-pick') && (
                        <span className="text-xs px-2 py-1 rounded-full bg-gradient-to-r from-[#00d9ff] to-[#b857ff] text-white font-medium">
                          AI Pick
                        </span>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {token.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 rounded-md bg-white/5 text-[#f6f6f9]/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Price and Change */}
                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <div className="text-2xl font-bold text-[#f6f6f9] mb-1">
                      ${token.priceUsd.toFixed(2)}
                    </div>
                    <div
                      className={`flex items-center justify-end gap-1 font-medium ${
                        token.change24h > 0 ? 'text-green-400' : 'text-red-400'
                      }`}
                    >
                      {token.change24h > 0 ? (
                        <TrendingUp size={16} />
                      ) : (
                        <TrendingDown size={16} />
                      )}
                      {Math.abs(token.change24h).toFixed(2)}%
                    </div>
                  </div>

                  {/* Sentiment */}
                  <div className="text-right">
                    <div className="text-xs text-[#f6f6f9]/50 mb-1">Sentiment</div>
                    <div className={`font-medium ${sentimentColors[token.sentiment]}`}>
                      {sentimentLabels[token.sentiment]}
                    </div>
                  </div>

                  {/* CTA */}
                  <a
                    href={token.dexUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-gradient-to-r from-[#ffb7c5] to-[#b857ff] rounded-lg font-semibold text-white hover:shadow-xl hover:-translate-y-1 transition-all inline-flex items-center gap-2"
                  >
                    Trade
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Analysis Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="glass-card p-8 mt-12"
        >
          <h2 className="text-2xl font-bold text-[#ffb7c5] mb-4 flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            RabbitRelay AI Analysis
          </h2>
          <div className="space-y-4">
            <p className="text-[#f6f6f9]/70">
              <span className="font-semibold text-[#00d9ff]">MegaCarrot (CARROT)</span> is showing strong
              bullish momentum with a 12.4% increase in the last 24 hours. Volume has increased by 47%,
              indicating growing interest from traders.
            </p>
            <p className="text-[#f6f6f9]/70">
              <span className="font-semibold text-[#b857ff]">NeonBeat (NEON)</span> has surged 22.1%
              following the announcement of their gaming partnership. Social sentiment is overwhelmingly positive.
            </p>
            <p className="text-xs text-[#f6f6f9]/50 pt-4 border-t border-white/10">
              AI analysis is updated every 15 minutes. Not financial advice. DYOR.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
