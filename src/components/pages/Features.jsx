'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Code, Paintbrush } from 'lucide-react';

const features = [
  {
    step: 'Step 1',
    title: 'Build Faster',
    content:
      'Create your MVP in record time with our pre-built blocks and components.',
    icon: Rocket,
    image:
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2070&auto=format&fit=crop',
  },
  {
    step: 'Step 2',
    title: 'Customize Easily',
    content:
      'Tailor every component to your needs with our intuitive design system and flexible architecture.',
    icon: Paintbrush,
    image:
      'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=2070&auto=format&fit=crop',
  },
  {
    step: 'Step 3',
    title: 'Deploy Confidently',
    content:
      'Launch your product with confidence using our optimized, responsive, and accessible components.',
    icon: Code,
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
  },
  {
    step: 'Step 4',
    title: 'Add Yours!',
    content:
      'Contribute your own blocks and become part of the MVPBlocks community.',
    icon: Code,
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
  },
];

export default function FeatureSteps() {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 100) {
        setProgress((prev) => prev + 100 / (4000 / 100));
      } else {
        setCurrentFeature((prev) => (prev + 1) % features.length);
        setProgress(0);
      }
    }, 100);
    return () => clearInterval(timer);
  }, [progress]);

  return (
    <section className="bg-black py-20 px-6 md:px-12 text-[#c8b4a0]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="relative mx-auto mb-12 max-w-2xl sm:text-center">
          <h2 className="text-3xl md:text-5xl font-light text-center text-[#e6e1d7]">
            Our Expertise
          </h2>
          <p className="text-center mt-3 text-[#c8b4a0]/80 text-lg">
            Tab Ogaal helps you create, customize, and deploy your product faster than ever.
          </p>
        </div>

        {/* Features Grid */}
        <div className="flex flex-col gap-8 md:grid md:grid-cols-2 md:gap-12">
          {/* Feature Steps */}
          <div className="order-2 space-y-6 md:order-1">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = index === currentFeature;

              return (
                <motion.div
                  key={index}
                  className="flex items-center gap-4 md:gap-6 p-4 rounded-lg border border-[#6b5545]/30 hover:bg-[#1a1d18]/50 transition-colors"
                  initial={{ opacity: 0.3, x: -20 }}
                  animate={{
                    opacity: isActive ? 1 : 0.4,
                    x: 0,
                    scale: isActive ? 1.03 : 1,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className={`flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full border-2 shadow-md ${
                      isActive
                        ? 'border-[#c8b4a0] bg-[#1a1d18] shadow-[0_0_20px_#c8b4a0aa]'
                        : 'border-[#6b5545] bg-[#1a1d18]'
                    }`}
                    animate={{
                      rotate: isActive ? [0, -10, 10, 0] : 0,
                      scale: isActive ? [1, 1.1, 1] : 1,
                    }}
                    transition={{
                      duration: 1.2,
                      ease: 'easeInOut',
                      repeat: isActive ? Infinity : 0,
                      repeatDelay: 3,
                    }}
                  >
                    <Icon
                      className={`h-6 w-6 ${
                        isActive ? 'text-[#c8b4a0]' : 'text-[#6b5545]'
                      }`}
                    />
                  </motion.div>

                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-[#c8b4a0] text-sm md:text-base">
                      {feature.content}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Feature Images */}
          <div className="order-1 md:order-2 relative h-[250px] md:h-[350px] lg:h-[450px] rounded-xl overflow-hidden border border-[#6b5545]/30 shadow-[0_5px_30px_-15px_#6b554580]">
            <AnimatePresence mode="wait">
              {features.map(
                (feature, index) =>
                  index === currentFeature && (
                    <motion.div
                      key={index}
                      className="absolute inset-0 overflow-hidden rounded-xl"
                      initial={{ y: 50, opacity: 0, rotateX: -10 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      exit={{ y: -50, opacity: 0, rotateX: 10 }}
                      transition={{ duration: 0.6, ease: 'easeInOut' }}
                    >
                      <img
                        src={feature.image}
                        alt={feature.title}
                        className="h-full w-full object-cover transform transition-transform hover:scale-105"
                      />
                      <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black via-black/50 to-transparent" />
                      <div className="absolute bottom-4 left-4 rounded-lg bg-black/60 p-2 backdrop-blur-sm">
                        <span className="text-[#c8b4a0] text-xs font-medium">
                          {feature.step}
                        </span>
                      </div>
                    </motion.div>
                  ),
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
