"use client";

import { motion } from "framer-motion";
import TextReveal from "./TextReveal";
import TypoMotion from "./TypoMotion";
import ScrollParallax from "./ScrollParallax";

export default function About() {
  return (
    <section id="about" style={{ padding: "140px 24px", position: "relative" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 56 }}>
          <p style={{ fontFamily: "var(--mono)", fontSize: 12, fontWeight: 500, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>About</p>
          <TypoMotion as="h2" variant="words" stagger={0.08} duration={0.5} scrollTriggered
            style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.2, fontFamily: "var(--font-heading)" }}>
            Engineer. Builder. Learner.
          </TypoMotion>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 48 }} className="md:!grid-cols-[2fr_1fr]">
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <TextReveal text="First-year CS student at NIT Jalandhar — scored in the top 1.7% of 1.3M candidates in JEE Main 2025." />
            <TextReveal text="Self-taught Go, Kotlin, React, TypeScript & Docker beyond the curriculum. Already shipped a published Android app and full-stack marketplaces with JWT auth." />
          </div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { v: "98.3%", l: "JEE Percentile" },
              { v: "21+", l: "Repos" },
              { v: "8+", l: "Languages" },
              { v: "4+", l: "Projects" },
            ].map((s, i) => (
              <ScrollParallax key={s.l} speed={-(i + 1) * 5}>
                <div style={{
                  background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px 16px", textAlign: "center",
                  transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 0 30px rgba(96, 165, 250, 0.08)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                  <p className="gradient-text" style={{ fontSize: 22, fontWeight: 700, fontFamily: "var(--mono)", letterSpacing: "-0.02em", marginBottom: 2 }}>{s.v}</p>
                  <p style={{ fontSize: 12, color: "var(--text-3)" }}>{s.l}</p>
                </div>
              </ScrollParallax>
            ))}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginTop: 80 }}>
          <p style={{ fontFamily: "var(--mono)", fontSize: 12, fontWeight: 500, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 24 }}>Tech Stack</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }} className="stagger-fade">
            {[
              { t: "Languages", s: "C · Python · Kotlin · Go · JS · TS" },
              { t: "Frontend", s: "React · Next.js · Tailwind · Vite" },
              { t: "Backend", s: "Go / Echo · GORM · REST · JWT" },
              { t: "Database", s: "PostgreSQL · Supabase · Docker" },
              { t: "Tools", s: "Git · GitHub · VS Code · Postman" },
              { t: "Core CS", s: "DSA · Discrete Math · Digital Logic" },
            ].map((c) => (
              <div key={c.t} style={{
                background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 16,
                transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-hover)"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 0 20px rgba(96, 165, 250, 0.06)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, color: "var(--accent)" }}>{c.t}</p>
                <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.6 }}>{c.s}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
