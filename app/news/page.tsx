'use client';

import { ExternalLink, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { announcements } from '@/data/news';

export default function NewsPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-poppins)] bg-gradient-to-r from-[#ffb7c5] via-[#b857ff] to-[#00d9ff] bg-clip-text text-transparent">
            News & Updates
          </h1>
          
          <p className="text-lg text-[#f6f6f9]/70 max-w-2xl mx-auto">
            Stay up to date with RabbitRelay and the MegaETH ecosystem
          </p>
        </motion.div>

        {/* News Items */}
        <div className="space-y-6">
          {announcements.map((announcement, index) => (
            <motion.a
              key={announcement.title}
              href={announcement.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              className="block glass-card p-6 md:p-8 group hover:scale-[1.02] transition-transform"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-[#f6f6f9]/50">
                    <Calendar size={16} />
                    {new Date(announcement.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                  
                  <h2 className="text-2xl font-bold text-[#ffb7c5] group-hover:text-[#b857ff] transition-colors">
                    {announcement.title}
                  </h2>
                  
                  <p className="text-[#f6f6f9]/70">
                    {announcement.excerpt}
                  </p>
                </div>

                <ExternalLink className="w-5 h-5 text-[#ffb7c5] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="glass-card p-8 mt-12 text-center space-y-4"
        >
          <h2 className="text-2xl font-bold text-[#ffb7c5]">
            Follow RabbitRelay
          </h2>
          <p className="text-[#f6f6f9]/70">
            Join our community for the latest updates, memes, and MegaETH alpha
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <a
              href="https://x.com/rabbitrelay"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 glass-card rounded-lg font-semibold text-[#ffb7c5] hover:bg-white/15 transition-all flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              X (Twitter)
            </a>
            <a
              href="https://discord.gg/rabbitrelay"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 glass-card rounded-lg font-semibold text-[#b857ff] hover:bg-white/15 transition-all flex items-center gap-2"
            >
              💬 Discord
            </a>
            <a
              href="https://t.me/rabbitrelay"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 glass-card rounded-lg font-semibold text-[#00d9ff] hover:bg-white/15 transition-all flex items-center gap-2"
            >
              📱 Telegram
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
