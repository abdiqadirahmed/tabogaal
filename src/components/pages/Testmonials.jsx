import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Highlight component for emphasis
function Highlight({ children }) {
  return <span className="bg-[#6b5545]/20 p-1 font-bold text-[#6b5545]">{children}</span>;
}

// Individual testimonial card
function TestimonialCard({ testimonial, isActive }) {
  return (
    <motion.div
      className={`absolute rounded-xl bg-[#1a1d18] p-6 shadow-lg border border-[#6b5545]/30 transition-all`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: isActive ? 1 : 0.4,
        scale: isActive ? 1 : 0.85,
        zIndex: isActive ? 20 : 10,
      }}
      style={{
        top: testimonial.top,
        left: testimonial.left,
        minWidth: "220px",
        maxWidth: "300px",
      }}
      transition={{
        duration: 0.8,
        y: { repeat: Infinity, repeatType: "mirror", duration: 3 + Math.random() * 2 },
        x: { repeat: Infinity, repeatType: "mirror", duration: 4 + Math.random() * 2 },
      }}
    >
      <p className="text-[#6b5545] mb-4">{testimonial.description}</p>
      <div className="flex items-center gap-4 border-t border-[#6b5545]/20 pt-3 mt-3">
        <img
          src={testimonial.img}
          alt={testimonial.name}
          className="h-10 w-10 rounded-full ring-1 ring-[#6b5545]"
        />
        <div>
          <p className="text-[#6b5545]/90 font-semibold">{testimonial.name}</p>
          <p className="text-[#6b5545]/70 text-xs">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const testimonials = [
    { name: "Jordan Hayes", role: "CTO", img: "https://randomuser.me/api/portraits/men/22.jpg", description: <>NexaUI transformed our workflow. <Highlight>Saved weeks of coding.</Highlight></>, top: "10%", left: "10%" },
    { name: "Maya Rodriguez", role: "Lead Dev", img: "https://randomuser.me/api/portraits/women/33.jpg", description: <>Accessibility and responsive design are top-notch. <Highlight>Really impressed.</Highlight></>, top: "15%", left: "60%" },
    { name: "Ethan Park", role: "Founder", img: "https://randomuser.me/api/portraits/men/32.jpg", description: <>Game-changer for our MVP. <Highlight>Launched 3 months early.</Highlight></>, top: "40%", left: "20%" },
    { name: "Zoe Bennett", role: "UX Architect", img: "https://randomuser.me/api/portraits/women/44.jpg", description: <>Micro-interactions are polished. <Highlight>Go-to solution.</Highlight></>, top: "60%", left: "50%" },
    { name: "Victor Nguyen", role: "Product Lead", img: "https://randomuser.me/api/portraits/men/55.jpg", description: <>Beautiful & functional dashboards. <Highlight>Engagement up 47%.</Highlight></>, top: "25%", left: "70%" },
    { name: "Amara Johnson", role: "Frontend", img: "https://randomuser.me/api/portraits/women/67.jpg", description: <>Documentation is exceptional. <Highlight>Implemented UI patterns fast.</Highlight></>, top: "50%", left: "15%" },
    { name: "Leo Tanaka", role: "Technologist", img: "https://randomuser.me/api/portraits/men/78.jpg", description: <>Perfect balance of flexibility. <Highlight>Clients love it.</Highlight></>, top: "70%", left: "35%" },
    { name: "Sophia Martinez", role: "E-commerce", img: "https://randomuser.me/api/portraits/women/89.jpg", description: <>Conversion increased 28%. <Highlight>Optimized checkout flow.</Highlight></>, top: "20%", left: "40%" },
    { name: "Aiden Wilson", role: "Healthcare", img: "https://randomuser.me/api/portraits/men/92.jpg", description: <>Accessibility features were crucial. <Highlight>Passed compliance.</Highlight></>, top: "55%", left: "65%" },
    { name: "Olivia Chen", role: "EdTech", img: "https://randomuser.me/api/portraits/women/29.jpg", description: <>Inclusive design principles. <Highlight>Engagement improved.</Highlight></>, top: "35%", left: "80%" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // rotate every 5 seconds
    return () => clearInterval(interval);
  }, []);

  // Constrain positions inside the container
  const boundedTestimonials = testimonials.map((t) => ({
    ...t,
    top: `calc(${t.top} * 0.85 + 5%)`,
    left: `calc(${t.left} * 0.85 + 5%)`,
  }));

  return (
    <section className="relative w-full px-4 py-32 h-[1100px] overflow-hidden bg-black">
      <h2 className="text-center text-3xl font-light text-[#e6e1d7] mb-4 md:text-5xl">
        What Our Users Are Saying
      </h2>
      <p className="mx-auto max-w-xl text-center text-[#6b5545] text-lg mb-20">
        Real developers share their experience with <span className="font-semibold text-[#6b5545]">Tab Ogaal</span>
      </p>

      <div className="relative w-full h-full">
        {boundedTestimonials.map((t, idx) => (
          <TestimonialCard key={idx} testimonial={t} isActive={idx === activeIndex} />
        ))}
      </div>
    </section>
  );
}
