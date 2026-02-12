'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const images = [
  '/Me.jpg',
  '/ARJOY-10-03-2022 (158).JPG',
  '/ARJOY-10-03-2022 (277).JPG',
  '/ARJOY-10-03-2022 (281).JPG',
  '/ARJOY-10-03-2022 (282).jpg',
  '/ARJOY-10-03-2022 (27888).jpg',
  '/Me.jpg',
  '/ARJOY-10-03-2022 (158).JPG',
  '/ARJOY-10-03-2022 (277).JPG',
  '/ARJOY-10-03-2022 (281).JPG',
  '/ARJOY-10-03-2022 (282).jpg',
];

export default function MasonryGallery() {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="min-h-screen py-20 px-4 md:px-6">

      {/* Invisible Container */}
      <div className="max-w-7xl mx-auto">

        {/* Masonry Grid */}
        <div className="columns-2 gap-3 space-y-3 sm:columns-3 md:columns-4 lg:columns-5 xl:columns-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              className="group relative overflow-hidden rounded-2xl shadow-lg"
            >
              <motion.img
                src={src}
                alt={`Gallery ${index}`}
                className={`w-full rounded-lg object-cover transition-all duration-300 ${
                  hovered === null
                    ? 'blur-0 scale-100'
                    : hovered === index
                    ? 'blur-0 scale-105'
                    : 'blur-xs'
                }`}
                whileHover={{ scale: 1.05 }}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
