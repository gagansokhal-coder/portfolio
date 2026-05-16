"use client";

import { useCallback, useRef } from "react";
import { motion } from "framer-motion";
import MagneticHover from "./MagneticHover";
import TypoMotion from "./TypoMotion";

const projects = [
  {
    title: "Lok Diksha",
    tag: "Anti-corruption citizen verification platform",
    tech: ["Kotlin", "Jetpack Compose", "Go"],
    bullets: ["Hosted on Amazon AWS EC2", "Trilingual: EN / HI / PA"],
    github: "https://github.com/gagansokhal-coder/fair_price_app",
  },
  {
    title: "Bero",
    tag: "Full-stack home services marketplace",
    tech: ["Go", "PostgreSQL", "Docker"],
    bullets: ["JWT + OTP auth flow", "Dockerized microservice backend"],
    github: "https://github.com/gagansokhal-coder/berotest",
  },
  {
    title: "CMK Feeds",
    tag: "Modern business website",
    tech: ["React", "TypeScript", "Tailwind"],
    bullets: ["Component-driven architecture", "Deployed on Vercel"],
    github: "https://github.com/gagansokhal-coder/cmk_feeds",
    live: "https://cmkfeeds.vercel.app",
  },
  {
    title: "Lost & Found",
    tag: "Campus utility — NIT Jalandhar",
    tech: ["TypeScript", "React", "REST API"],
    bullets: ["Search & filter system", "Real-time item tracking"],
    github: "https://github.com/gagansokhal-coder/lost_and_found",
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "140px 24px", position: "relative" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 56 }}>
          <p style={{ fontFamily: "var(--mono)", fontSize: 12, fontWeight: 500, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Work</p>
          <TypoMotion as="h2" variant="wave" stagger={0.1} duration={0.5} scrollTriggered
            style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)", fontWeight: 700, letterSpacing: "-0.03em", fontFamily: "var(--font-heading)" }}>
            Featured Projects
          </TypoMotion>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }} className="md:!grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project: p, index: i }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * -8;
    const rotateY = (x - 0.5) * 8;
    cardRef.current.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
    cardRef.current.style.setProperty("--shine-x", `${x * 100}%`);
    cardRef.current.style.setProperty("--shine-y", `${y * 100}%`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(800px) rotateX(0) rotateY(0) scale(1)";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.08 }}
    >
      <div
        ref={cardRef}
        className="project-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-hover)"; e.currentTarget.style.background = "var(--bg-card-hover)"; }}
        style={{
          background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14,
          padding: 24, display: "flex", flexDirection: "column", position: "relative", overflow: "hidden",
        }}
      >
        {/* Shine overlay */}
        <div className="card-shine" />

        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4, fontFamily: "var(--font-heading)" }}>{p.title}</h3>
        <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 16 }}>{p.tag}</p>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
          {p.bullets.map((b) => (
            <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "var(--text-2)" }}>
              <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--accent)", marginTop: 7, flexShrink: 0 }} />
              {b}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
          {p.tech.map((t) => (
            <span key={t} style={{
              fontSize: 11, fontWeight: 500, padding: "3px 10px", borderRadius: 6,
              background: "var(--accent-dim)", color: "var(--accent)",
              border: "1px solid rgba(96, 165, 250, 0.1)",
            }}>{t}</span>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
          <MagneticHover strength={0.3} radius={60}>
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="link-underline" style={{ fontSize: 12, color: "var(--text-3)", display: "flex", alignItems: "center", gap: 5, transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-3)")}>
              <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 13, height: 13 }}><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
              Source
            </a>
          </MagneticHover>
          {p.live && (
            <MagneticHover strength={0.3} radius={60}>
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-underline" style={{ fontSize: 12, color: "var(--accent-secondary)", marginLeft: "auto", transition: "opacity 0.2s" }}>
                Live Demo →
              </a>
            </MagneticHover>
          )}
        </div>
      </div>
    </motion.div>
  );
}
