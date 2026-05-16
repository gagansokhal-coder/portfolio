"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const categories = [
  {
    title: "Languages",
    skills: "C · Python · Kotlin · Go · JavaScript · TypeScript · SQL",
  },
  {
    title: "Frontend",
    skills: "React · Next.js · Tailwind CSS · Vite · Jetpack Compose",
  },
  {
    title: "Backend",
    skills: "Go / Echo v4 · GORM · REST APIs · JWT Auth · MVC",
  },
  {
    title: "Database & Cloud",
    skills: "PostgreSQL · Supabase · Docker · Vercel",
  },
  {
    title: "Tools",
    skills: "Git · GitHub · VS Code · Postman · Android Studio",
  },
  {
    title: "Core CS",
    skills: "Data Structures · Discrete Math · Digital Logic · Algorithms",
  },
];

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="section relative z-10">
      <div className="max-w-[1080px] mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="section-label">Tech Stack</p>
          <h2 className="heading-lg text-[var(--text-primary)]">
            Skills & Technologies
          </h2>
        </div>

        {/* Compact grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card p-5"
            >
              <h3 className="heading-md text-[var(--text-primary)] mb-3">
                {cat.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {cat.skills}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
