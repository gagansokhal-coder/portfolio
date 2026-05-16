"use client";

import { motion } from "framer-motion";
import TypoMotion from "./TypoMotion";
import MagneticHover from "./MagneticHover";

export default function OpenSource() {
  return (
    <section id="opensource" style={{ padding: "100px 24px", position: "relative" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ marginBottom: 40 }}>
          <p style={{ fontFamily: "var(--mono)", fontSize: 12, fontWeight: 500, color: "var(--accent-secondary)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Community</p>
          <TypoMotion as="h2" variant="words" stagger={0.08} duration={0.5} scrollTriggered
            style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)", fontWeight: 700, letterSpacing: "-0.03em", fontFamily: "var(--font-heading)" }}>
            Open Source & Learning
          </TypoMotion>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 10 }} className="md:!grid-cols-2">
          {[
            { t: "21+ Public Repositories", d: "Kotlin, Go, React, TypeScript — mobile, web, backend" },
            { t: "First Contributions", d: "Contributed to the global first-contributions project" },
            { t: "Up-for-Grabs.net", d: "Helped curate beginner-friendly open-source issues" },
            { t: "Insomnia'26 — IIT Roorkee", d: "Hackathon participant as Team codeslayer from NIT Jalandhar" },
          ].map((item, i) => (
            <motion.div key={item.t} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <MagneticHover strength={0.15} radius={80}>
                <div
                  style={{
                    background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 18,
                    display: "flex", alignItems: "flex-start", gap: 12,
                    transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-hover)"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 0 20px rgba(167, 139, 250, 0.06)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent-secondary)", marginTop: 6, flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 2, color: "var(--text-1)" }}>{item.t}</p>
                    <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.5 }}>{item.d}</p>
                  </div>
                </div>
              </MagneticHover>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
