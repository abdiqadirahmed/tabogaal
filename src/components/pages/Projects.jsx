import React from "react";
import { Card } from "../ui/card";
import { motion } from "framer-motion";

const projects = [
  { title: "Portfolio Website", description: "My personal website built with React & Tailwind CSS" },
  { title: "E-commerce App", description: "Modern e-commerce app with full cart functionality" },
  { title: "Blog Platform", description: "React + Node.js blog platform with admin panel" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-zinc-100">
      <h2 className="text-4xl font-bold text-center mb-12 text-zinc-900">Projects</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
          >
            <Card className="p-6 hover:shadow-lg transition-shadow bg-white">
              <h3 className="text-2xl font-semibold mb-2 text-zinc-900">{project.title}</h3>
              <p className="text-zinc-700">{project.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
