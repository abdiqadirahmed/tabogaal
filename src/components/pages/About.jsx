import React, { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  Award,
  Building,
  LineChart,
  CheckCircle,
  Clock,
  Zap,
  Sparkles,
} from 'lucide-react';

const colors = {
  50: '#f8f7f5',
  100: '#e6e1d7',
  200: '#c8b4a0',
  500: '#6b5545',
};

const stats = [
  { value: 25, label: 'Happy Clients', icon: <Users className="h-5 w-5" />, color: 'from-rose-500 to-orange-500' },
  { value: 2, label: 'Years Experience', icon: <Clock className="h-5 w-5" />, color: 'from-blue-500 to-cyan-500' },
  { value: 25, label: 'Projects Completed', icon: <CheckCircle className="h-5 w-5" />, color: 'from-green-500 to-emerald-500' },
  { value: 3, label: 'Awards Won', icon: <Award className="h-5 w-5" />, color: 'from-purple-500 to-violet-500' },
];

export default function About() {
  const aboutRef = useRef(null);
  const statsRef = useRef(null);
  const timelineRef = useRef(null);
  const gradientRef = useRef(null);

  const aboutInView = useInView(aboutRef, { once: true, amount: 0.3 });
  const timelineInView = useInView(timelineRef, { once: true, amount: 0.2 });

  useEffect(() => {
    // Floating animations on scroll
    let scrolled = false;
    function onScroll() {
      if (!scrolled) {
        scrolled = true;
        document.querySelectorAll('.floating-element').forEach((el, index) => {
          setTimeout(() => {
            el.style.animationPlayState = 'running';
          }, index * 200);
        });
      }
    }
    window.addEventListener('scroll', onScroll);

    // Mouse-follow gradient
    const gradient = gradientRef.current;
    function onMouseMove(e) {
      if (gradient) {
        gradient.style.left = e.clientX - 192 + 'px';
        gradient.style.top = e.clientY - 192 + 'px';
        gradient.style.opacity = '1';
      }
    }
    function onMouseLeave() {
      if (gradient) gradient.style.opacity = '0';
    }
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#1a1d18] via-black to-[#2a2e26] text-[#e6e1d7] font-sans pt-0 pb-24 md:pb-32"
    >
      {/* Grid Background */}
      <svg className="absolute inset-0 h-full w-full -z-10 opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(200,180,160,0.08)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Floating circles */}
      {['top-16 left-1/4', 'top-1/3 right-1/5', 'bottom-1/4 left-1/6', 'bottom-1/5 right-1/4'].map((pos, i) => (
        <div key={i} className={`floating-element absolute ${pos} h-3 w-3 rounded-full bg-[#c8b4a0] opacity-20 animate-pulse`} />
      ))}

      {/* Mouse-follow gradient */}
      <div
        ref={gradientRef}
        className="pointer-events-none fixed h-96 w-96 rounded-full opacity-0 blur-3xl transition-all duration-500 ease-out"
        style={{ background: `radial-gradient(circle, ${colors[500]}0D 0%, transparent 100%)` }}
      />

      <div className="relative z-10 container mx-auto max-w-6xl px-4 md:px-6 pt-24">
        {/* Header */}
        <div className="text-center mx-auto mb-16 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-4 flex justify-center">
            <Badge variant="outline" className="border-primary/20 bg-primary/5 rounded-full px-4 py-1 text-sm font-medium">
              <Sparkles className="text-primary mr-1 h-3.5 w-3.5" /> About Us
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-clip-text text-[#c8b4a0] bg-gradient-to-b from-foreground to-foreground/70 text-4xl font-bold sm:text-5xl"
          >
            About Us
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#c8b4a0] mt-4 text-xl"
          >
            Delivering excellence for over 2 years
          </motion.p>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="mb-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className={`group relative overflow-hidden rounded-xl p-8 bg-[#1a1d18] border border-[#544237]/30`}
            >
              <div className={`absolute -top-6 -right-6 h-28 w-28 rounded-full bg-gradient-to-br opacity-20 blur-2xl ${stat.color}`} />
              <div className="flex items-center gap-5">
                <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${stat.color}`}>
                  {React.cloneElement(stat.icon, { className: "h-8 w-8" })}
                </div>
                <div className="flex flex-col">
                  <h3 className="text-4xl font-bold">{stat.value}+</h3>
                  <p className="text-[#c8b4a0] text-base">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* About Content */}
        <div ref={aboutRef} className="grid gap-16 md:grid-cols-2 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="inline-flex h-18 w-18 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-600 text-white shadow-lg">
              <Zap className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="text-[#c8b4a0] leading-relaxed">
              Empowering businesses with innovative digital solutions that drive growth, enhance experiences, and create lasting value.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="inline-flex h-18 w-18 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/80 to-blue-500/60 text-white shadow-lg">
              <LineChart className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-bold">Our Vision</h2>
            <p className="text-[#c8b4a0] leading-relaxed">
              To be the leading provider of transformative digital experiences, recognized globally for excellence, innovation, and client success.
            </p>
          </motion.div>
        </div>

        {/* Team Intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={aboutInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex items-start gap-4"
        >
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-violet-500 text-primary">
            <Building className="h-5 w-5" />
          </div>
          <p className="text-[#c8b4a0] leading-relaxed">
            We are a passionate team delivering exceptional solutions that help businesses thrive in the digital landscape. Our innovation and quality make us a trusted partner worldwide.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
