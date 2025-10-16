'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const blossomCount = 20;

export default function Background() {
  const [blossoms, setBlossoms] = useState(
    Array.from({ length: blossomCount }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 15 + Math.random() * 10,
      size: 6 + Math.random() * 8,
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setBlossoms((prev) =>
        prev.map((b) => ({
          ...b,
          left: Math.random() * 100,
          delay: Math.random() * 10,
          duration: 15 + Math.random() * 10,
          size: 6 + Math.random() * 8,
        }))
      );
    }, 20000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2b] via-[#241b3a] to-[#0b0714]" />
      <div className="absolute inset-0 bg-[url('/images/tokyo-skyline.svg')] bg-bottom bg-repeat-x opacity-40" />
      <div className="absolute inset-y-0 w-full bg-gradient-to-r from-transparent via-[#b857ff11] to-transparent" />
      <div className="absolute inset-y-0 w-full bg-[radial-gradient(circle_at_top,_rgba(255,183,197,0.15),_transparent_70%)]" />

      <div className="absolute inset-0" aria-hidden>
        {blossoms.map((blossom) => (
          <motion.span
            key={blossom.id}
            className="cherry-blossom"
            style={{
              left: `${blossom.left}%`,
              width: blossom.size,
              height: blossom.size,
              animationDelay: `${blossom.delay}s`,
              animationDuration: `${blossom.duration}s`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: ['-10vh', '100vh'],
              rotate: [0, 180],
            }}
            transition={{
              repeat: Infinity,
              duration: blossom.duration,
              ease: 'linear',
              delay: blossom.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}
