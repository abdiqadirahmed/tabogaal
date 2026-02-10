import React from "react";
import { Card } from "../ui/card";
import { motion } from "framer-motion";

const experiences = [
  { role: "Frontend Developer", company: "XYZ Tech", duration: "2023 - Present" },
  { role: "Junior Developer", company: "ABC Solutions", duration: "2021 - 2023" },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-zinc-50">
      <h2 className="text-4xl font-bold text-center mb-12 text-zinc-900">Experience</h2>
      <div className="max-w-4xl mx-auto space-y-6">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
          >
            <Card className="p-6 bg-white hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-semibold text-zinc-900">{exp.role}</h3>
              <p className="text-zinc-700">{exp.company}</p>
              <span className="text-zinc-500">{exp.duration}</span>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
