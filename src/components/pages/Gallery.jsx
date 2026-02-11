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
  '/ARJOY-10-03-2022 (27888).jpg',
  '/Me.jpg',
  '/ARJOY-10-03-2022 (158).JPG',
  '/ARJOY-10-03-2022 (277).JPG',
  '/ARJOY-10-03-2022 (281).JPG',
  '/ARJOY-10-03-2022 (282).jpg',
  '/ARJOY-10-03-2022 (27888).jpg',
];

export default function MasonryGallery() {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="min-h-screen px-4 py-20 md:px-6">

      {/* Title */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extralight tracking-tight md:text-5xl text-[#e6e1d7]">
          Gallery
        </h1>
        <p className="mt-3 text-[#c8b4a0]">
          Explore our Training & Workshops Gallery.
        </p>
      </div>

      {/* Masonry Grid */}
      <div className="columns-2 gap-3 space-y-3 transition-all sm:columns-3 md:columns-4 lg:columns-5 xl:columns-6">
        {images.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            className="group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 ease-in-out"
          >
            <motion.img
              src={src}
              alt={`Random ${index}`}
              className={`w-full rounded-lg object-cover transition-all duration-300 ease-in-out ${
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
  );
}
