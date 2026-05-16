"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const certs = [
  {
    title: "Insomnia'26 — IIT Roorkee",
    issuer: "IIT Roorkee · Unstop",
    desc: "Hackathon participant as Team codeslayer from NIT Jalandhar.",
  },
  {
    title: "Self-Directed Full-Stack Learning",
    issuer: "Self-Taught · 2025–Present",
    desc: "Go, Kotlin, React, TypeScript, Docker — beyond first-year curriculum.",
  },
  {
    title: "C Programming",
    issuer: "NIT Jalandhar · 2025",
    desc: "Data structures, pointers, memory management, algorithmic problem-solving.",
  },
  {
    title: "Python Programming",
    issuer: "NIT Jalandhar · 2025",
    desc: "OOP, data processing, scripting, and automation fundamentals.",
  },
];

export default function Certifications() {
  return (
    <SectionWrapper id="certifications" className="section relative z-10">
      <div className="max-w-[1080px] mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="section-label">Learning</p>
          <h2 className="heading-lg text-[var(--text-primary)]">
            Certifications & Coursework
          </h2>
        </div>

        {/* Simple list layout */}
        <div className="space-y-3 max-w-2xl">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card p-5 flex items-start gap-4"
            >
              <div className="w-2 h-2 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
              <div>
                <h3 className="text-sm font-medium text-[var(--text-primary)] mb-0.5">
                  {cert.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] mb-1.5">
                  {cert.issuer}
                </p>
                <p className="text-sm text-[var(--text-secondary)]">
                  {cert.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
