import React from "react";
import { motion as Motion } from "framer-motion";
import { Zap, LineChart } from "lucide-react";

const pillars = [
  {
    title: "Our Mission",
    description:
      "To empower businesses with innovative digital solutions that accelerate growth, elevate user experiences, and create lasting value.",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "Our Vision",
    description:
      "To become a leading global provider of transformative digital experiences, recognized for excellence, innovation, and client success.",
    icon: <LineChart className="h-6 w-6" />,
  },
];

export default function MissionVision() {
  return (
    <section
      id="mission"
      className="relative w-full overflow-hidden bg-black px-6 py-24 text-[#e6e1d7] md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full border border-[#6b5545]/40 bg-[#1a1d18] px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-[#c8b4a0]">
            Purpose &amp; Direction
          </span>
          <h2 className="text-3xl font-light tracking-tight text-[#f8f7f5] md:text-5xl">
            Mission &amp; Vision
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {pillars.map(({ title, description, icon }, index) => (
            <Motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-2xl border border-[#6b5545]/35 bg-[#1a1d18]/80 p-8 md:p-10 transition-colors hover:border-[#c8b4a0]/50"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#6b5545]/15 blur-2xl transition-opacity group-hover:opacity-80" />

              <div className="mb-6 inline-flex h-13 w-13 items-center justify-center rounded-xl border border-[#6b5545]/45 bg-black/50 text-[#c8b4a0]">
                {icon}
              </div>

              <h3 className="text-2xl font-semibold text-[#f8f7f5]">{title}</h3>
              <p className="mt-3 text-base leading-relaxed text-[#c8b4a0]">
                {description}
              </p>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
