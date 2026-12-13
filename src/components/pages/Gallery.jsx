'use client';

import { useState } from 'react';
import { motion as Motion } from 'framer-motion';

const images = [
  '/1.jpg',
  '/3.jpg',
  '/4.jpg',
  '/2.jpg',
  '/5.jpg',
];

export default function MasonryGallery() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="gallery" className="min-h-screen py-20 px-4 md:px-6 bg-black">

      {/* Wider Invisible Container */}
      <div className="max-w-[1400px] mx-auto">

        {/* Masonry Grid */}
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 md:columns-3 lg:columns-4">
          {images.map((src, index) => (
            <Motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              className="group relative overflow-hidden rounded-2xl shadow-lg"
            >
              <Motion.img
                src={src}
                alt={`Gallery ${index}`}
                className={`w-full rounded-2xl object-cover transition-all duration-300 ${
                  hovered === null
                    ? 'blur-0 scale-100'
                    : hovered === index
                    ? 'blur-0 scale-105'
                    : 'blur-xs'
                }`}
                whileHover={{ scale: 1.05 }}
              />
            </Motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
