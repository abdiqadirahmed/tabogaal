import React from "react";
import { Rocket, Cpu, ShieldCheck, Users } from "lucide-react";

const features = [
  {
    icon: <Rocket className="h-8 w-8 text-[#6b5545]" />,
    title: "Digital Acceleration",
    description:
      "Launch impactful strategies that fuel business growth through innovation and design.",
  },
  {
    icon: <Cpu className="h-8 w-8 text-[#6b5545]" />,
    title: "Smart Software",
    description:
      "We build tailored platforms that automate, scale, and empower your workflow.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-[#6b5545]" />,
    title: "Secure by Design",
    description:
      "Our solutions are built with enterprise-grade security to protect your data and users.",
  },
  {
    icon: <Users className="h-8 w-8 text-[#6b5545]" />,
    title: "Collaborative Team",
    description:
      "We partner closely with you, combining strategy and tech to deliver real results.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative w-full bg-[#111210] text-[#e6e1d7] py-24 px-6 md:px-16"
    >
      {/* Section Header */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extralight mb-4">
          Our Expertise
        </h2>
        <div className="h-px w-24 mx-auto opacity-30 bg-gradient-to-r from-transparent via-[#c8b4a0] to-transparent" />
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group relative flex flex-col items-center text-center p-8 bg-[#1a1d18] rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-500"
          >
            {/* Icon with animated background */}
            <div className="flex items-center justify-center h-16 w-16 mb-6 rounded-full bg-gradient-to-br from-[#6b5545]/10 to-[#6b5545]/5 group-hover:from-[#6b5545]/20 group-hover:to-[#6b5545]/10 transition-all duration-500">
              {feature.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-medium mb-3 group-hover:text-[#c8b4a0] transition-colors duration-300">
              {feature.title}
            </h3>

            {/* Description */}
            <p className="text-sm opacity-80 group-hover:opacity-100 transition-opacity duration-300">
              {feature.description}
            </p>

            {/* Decorative hover effect */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#6b5545]/30 via-transparent to-[#6b5545]/30 opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
}
