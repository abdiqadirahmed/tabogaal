import React from 'react';
import { motion as Motion } from 'framer-motion';

export default function SpiralLoader() {
  const dots = 8;
  const radius = 20;
  const color = '#6b5545'; // custom spiral color

  return (
    <div className="relative h-16 w-16">
      {Array.from({ length: dots }).map((_, index) => {
        const angle = (index / dots) * (2 * Math.PI);
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);

        return (
          <Motion.div
            key={index}
            className="absolute h-3 w-3 rounded-full"
            style={{
              backgroundColor: color,
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: (index / dots) * 1.5,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </div>
  );
}
