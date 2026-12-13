'use client';

import { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Code2, Smartphone, Globe, ShieldCheck, Headphones, ArrowUpRight } from 'lucide-react';

const services = [
  {
    code: '01',
    category: 'Software Engineering',
    title: 'Software Development',
    content:
      'Re-engineering legacy systems and building custom software for higher performance, modern interfaces, and intuitive usability.',
    icon: Code2,
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop',
  },
  {
    code: '02',
    category: 'Mobile Solutions',
    title: 'Mobile App Development',
    content:
      'Building fast, thoughtfully crafted mobile applications that deliver seamless convenience and reliability on every device.',
    icon: Smartphone,
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop',
  },
  {
    code: '03',
    category: 'Web Platforms',
    title: 'Web Design & Development',
    content:
      'Creating responsive, conversion-focused websites and web applications tailored to your users and business goals.',
    icon: Globe,
    image:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2070&auto=format&fit=crop',
  },
  {
    code: '04',
    category: 'Infrastructure',
    title: 'Network & Security',
    content:
      'Deploying scalable, hardened infrastructure to ensure reliable connectivity, resilience, and protected data exchange.',
    icon: ShieldCheck,
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2070&auto=format&fit=crop',
  },
  {
    code: '05',
    category: 'Advisory & Care',
    title: 'IT Consulting & Support',
    content:
      'Providing strategic technology guidance and rapid troubleshooting to keep your teams and operations running smoothly.',
    icon: Headphones,
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop',
  },
];

export default function FeatureSteps() {
  const [currentService, setCurrentService] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setCurrentService((prev) => (prev + 1) % services.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const active = services[currentService];

  return (
    <section
      id="features"
      className="relative bg-black py-24 px-6 md:px-12 text-[#c8b4a0]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="relative mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-block mb-3 rounded-full border border-[#6b5545]/40 bg-[#1a1d18] px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-[#c8b4a0]">
            Capabilities
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-[#f8f7f5]">
            Our Expertise
          </h2>
          <p className="mt-4 text-[#c8b4a0]/85 text-base md:text-lg leading-relaxed">
            End-to-end engineering, digital platforms, and resilient infrastructure built to move your business forward.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-stretch">
          {/* Service List */}
          <div className="order-2 lg:order-1 lg:col-span-6 space-y-3.5">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isActive = index === currentService;

              return (
                <button
                  key={service.code}
                  type="button"
                  onClick={() => setCurrentService(index)}
                  className={`group w-full text-left flex items-start gap-4 p-4 md:p-5 rounded-xl border transition-all duration-300 ${
                    isActive
                      ? 'border-[#c8b4a0]/60 bg-[#1a1d18] shadow-[0_8px_30px_-12px_rgba(200,180,160,0.22)]'
                      : 'border-[#6b5545]/25 bg-[#111210]/70 opacity-75 hover:opacity-100 hover:border-[#6b5545]/50 hover:bg-[#1a1d18]/60'
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                      isActive
                        ? 'border-[#c8b4a0] bg-[#6b5545]/25 text-[#f8f7f5] shadow-[0_0_18px_rgba(200,180,160,0.25)]'
                        : 'border-[#6b5545]/40 bg-[#1a1d18] text-[#c8b4a0]/75 group-hover:text-[#c8b4a0]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[11px] font-mono tracking-wider text-[#c8b4a0]/60">
                          {service.code}
                        </span>
                        <h3
                          className={`text-base md:text-lg font-semibold transition-colors ${
                            isActive ? 'text-[#f8f7f5]' : 'text-[#e6e1d7]'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                          isActive
                            ? 'text-[#c8b4a0] translate-x-0 opacity-100'
                            : 'text-[#6b5545] -translate-x-1 opacity-0 group-hover:opacity-70 group-hover:translate-x-0'
                        }`}
                      />
                    </div>
                    <p className="mt-1.5 text-sm text-[#c8b4a0]/85 leading-relaxed">
                      {service.content}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Service Visual Showcase */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative min-h-[300px] md:min-h-[420px] lg:min-h-full rounded-2xl overflow-hidden border border-[#6b5545]/35 bg-[#111210] shadow-[0_12px_40px_-15px_rgba(107,85,69,0.45)]">
            <AnimatePresence mode="wait">
              <Motion.div
                key={active.code}
                className="absolute inset-0 overflow-hidden"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <img
                  src={active.image}
                  alt={active.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/15" />

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#c8b4a0]/30 bg-black/65 px-3 py-1 backdrop-blur-md">
                    <span className="text-xs font-mono text-[#c8b4a0]">
                      {active.code} / 0{services.length}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-[#c8b4a0]/60" />
                    <span className="text-xs font-medium text-[#e6e1d7]">
                      {active.category}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl md:text-3xl font-light text-[#f8f7f5]">
                    {active.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm md:text-base text-[#e6e1d7]/85 leading-relaxed">
                    {active.content}
                  </p>
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
