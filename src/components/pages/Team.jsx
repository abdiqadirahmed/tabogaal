import React, { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Users, Linkedin, Mail } from 'lucide-react';

const colors = {
  50: '#f8f7f5',
  100: '#e6e1d7',
  200: '#c8b4a0',
  500: '#6b5545',
};

// Sample team data — you can update this dynamically
const teamMembers = [
  {
    name: 'Abdiqadir Ahmed',
    role: 'Founder',
    image: '/Me.jpg', // replace with your actual image path
    linkedin: '#',
    email: 'mailto:abdiqadir@example.com',
  },
  {
    name: 'Amina Ali',
    role: 'Lead Designer',
    image: '/team/amina.png',
    linkedin: '#',
    email: 'mailto:amina@example.com',
  },
  {
    name: 'Amina Ali',
    role: 'Lead Designer',
    image: '/team/amina.jpg',
    linkedin: '#',
    email: 'mailto:amina@example.com',
  },
];

export default function Team() {
  const teamRef = useRef(null);
  const gradientRef = useRef(null);
  const teamInView = useInView(teamRef, { once: true, amount: 0.2 });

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
    <section id="team" className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-[#1a1d18] via-black to-[#2a2e26] text-[#e6e1d7] font-sans">
      {/* Grid Background */}
      <svg className="absolute inset-0 h-full w-full -z-10 opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-team" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(200,180,160,0.08)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-team)" />
      </svg>

      {/* Floating elements */}
      {['top-20 left-1/4', 'top-1/3 right-1/5', 'bottom-1/4 left-1/6', 'bottom-1/5 right-1/4'].map((pos, i) => (
        <div key={i} className={`floating-element absolute ${pos} h-3 w-3 rounded-full bg-[#c8b4a0] opacity-20 animate-pulse`} />
      ))}

      {/* Mouse-follow gradient */}
      <div
        ref={gradientRef}
        className="pointer-events-none fixed h-96 w-96 rounded-full opacity-0 blur-3xl transition-all duration-500 ease-out"
        style={{ background: `radial-gradient(circle, ${colors[500]}0D 0%, transparent 100%)` }}
      />

      <div className="relative z-10 container mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24">
        {/* Header */}
        <div className="text-center mx-auto mb-16 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 flex justify-center"
          >
            <Badge variant="outline" className="border-primary/20 bg-primary/5 rounded-full px-4 py-1 text-sm font-medium">
              <Sparkles className="text-primary mr-1 h-3.5 w-3.5" /> Our Team
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-clip-text text-[#c8b4a0] bg-gradient-to-b from-foreground to-foreground/70 text-4xl font-bold sm:text-5xl"
          >
            Meet the Team
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#c8b4a0] mt-4 text-xl"
          >
            Passionate minds behind our success
          </motion.p>
        </div>

        {/* Team Cards */}
        <div ref={teamRef} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={teamInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              className="group relative overflow-hidden rounded-xl bg-[#1a1d18] border border-[#544237]/30 shadow-lg hover:shadow-xl transition"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-lg font-bold text-[#e6e1d7]">{member.name}</h3>
                <p className="text-[#c8b4a0] text-sm mb-4">{member.role}</p>
                <div className="flex justify-center gap-4">
                  <a href={member.linkedin} target="_blank" rel="noreferrer" className="text-[#c8b4a0] hover:text-white transition">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href={member.email} className="text-[#c8b4a0] hover:text-white transition">
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
