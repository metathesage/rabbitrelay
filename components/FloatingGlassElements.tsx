'use client';

import { motion } from 'framer-motion';

export default function FloatingGlassElements() {
  const elements = [
    { size: 120, x: '10%', y: '20%', delay: 0 },
    { size: 80, x: '85%', y: '30%', delay: 2 },
    { size: 100, x: '75%', y: '70%', delay: 4 },
    { size: 90, x: '15%', y: '75%', delay: 1 },
    { size: 60, x: '50%', y: '15%', delay: 3 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((el, i) => (
        <motion.div
          key={i}
          className="absolute glass rounded-3xl"
          style={{
            width: el.size,
            height: el.size,
            left: el.x,
            top: el.y,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            delay: el.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
