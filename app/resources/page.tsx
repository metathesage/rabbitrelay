'use client';

import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { resources } from '@/data/resources';

export default function ResourcesPage() {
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
            Resources & Tools
          </h1>
          
          <p className="text-lg text-[#f6f6f9]/70 max-w-2xl mx-auto">
            Everything you need to navigate the MegaETH ecosystem
          </p>
        </motion.div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <motion.a
              key={resource.title}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              className="glass-card p-6 space-y-4 group hover:scale-105 transition-transform"
            >
              {/* Icon and Category */}
              <div className="flex items-start justify-between">
                <div className="text-5xl">{resource.icon}</div>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-gradient-to-r from-[#ffb7c5] to-[#b857ff] text-white">
                  {resource.category}
                </span>
              </div>

              {/* Title and Description */}
              <div>
                <h3 className="text-xl font-bold text-[#ffb7c5] mb-2 flex items-center gap-2">
                  {resource.title}
                  <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-[#f6f6f9]/70 leading-relaxed">
                  {resource.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Submit Resource CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="glass-card p-8 mt-12 text-center space-y-4"
        >
          <h2 className="text-2xl font-bold text-[#ffb7c5]">
            Have a Resource to Share?
          </h2>
          <p className="text-[#f6f6f9]/70 max-w-2xl mx-auto">
            Know a useful tool or guide for the MegaETH community? Submit it to be featured!
          </p>
          <button className="px-6 py-3 bg-gradient-to-r from-[#ffb7c5] to-[#b857ff] rounded-lg font-semibold text-white hover:shadow-xl hover:-translate-y-1 transition-all">
            Submit Resource
          </button>
        </motion.div>
      </div>
    </div>
  );
}
