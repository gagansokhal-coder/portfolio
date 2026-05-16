"use client";

import { useState, useEffect, useRef, useCallback, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import MagneticHover from "./MagneticHover";
import ScrollParallax from "./ScrollParallax";
import MorphingSVG from "./MorphingSVG";
import TypoMotion from "./TypoMotion";

const ThreeScene = lazy(() => import("./ThreeScene"));

const roles = ["Full Stack Developer", "AI/ML Enthusiast", "Open Source Contributor"];

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const iv = setInterval(() => setIdx((p) => (p + 1) % roles.length), 3200);
    return () => clearInterval(iv);
  }, []);

  /* 3D tilt on photo */
  const handlePhotoMouseMove = useCallback((e: React.MouseEvent) => {
    if (!photoRef.current) return;
    const rect = photoRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    photoRef.current.style.transform = `perspective(600px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.03)`;
  }, []);

  const handlePhotoMouseLeave = useCallback(() => {
    if (!photoRef.current) return;
    photoRef.current.style.transform = "perspective(600px) rotateY(0) rotateX(0) scale(1)";
  }, []);

  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "80px 24px 0", position: "relative", overflow: "hidden" }}>
      {/* Three.js 3D Scene — rendered behind content */}
      <Suspense fallback={null}>
        <ThreeScene />
      </Suspense>

      {/* Morphing SVG blobs — ambient background */}
      <MorphingSVG color="#60a5fa" size={700} style={{ top: "-200px", right: "-200px" }} duration={10} />
      <MorphingSVG color="#a78bfa" size={500} style={{ bottom: "-150px", left: "-200px" }} duration={12} />

      {/* Parallax decorative shapes */}
      <ScrollParallax speed={-30} className="parallax-shape parallax-shape-1" />
      <ScrollParallax speed={-20} className="parallax-shape parallax-shape-2" />

      <div style={{ maxWidth: 960, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr", gap: 48, alignItems: "center", position: "relative", zIndex: 1 }} className="lg:!grid-cols-[1fr_auto]">

        {/* Left — Text */}
        <div>
          {/* Status pill with ping animation */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 999, border: "1px solid var(--border)", marginBottom: 32, background: "rgba(96, 165, 250, 0.04)" }}>
            <span style={{ position: "relative", width: 6, height: 6 }}>
              <span style={{ position: "absolute", width: 6, height: 6, borderRadius: "50%", background: "#34d399" }} />
              <span className="status-dot-ping" style={{ position: "absolute", width: 6, height: 6, borderRadius: "50%", background: "#34d399" }} />
            </span>
            <span style={{ fontSize: 12, color: "var(--text-2)", fontWeight: 500 }}>Open to Internships</span>
          </motion.div>

          {/* Name — TypoMotion character stagger with gradient */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.3 }}
            style={{ marginBottom: 16 }}>
            <TypoMotion
              as="h1"
              variant="chars"
              stagger={0.04}
              duration={0.5}
              delay={0.2}
              style={{ fontSize: "clamp(2.8rem, 6vw, 4.2rem)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.05, fontFamily: "var(--font-heading)" }}
              className="gradient-text-shimmer"
            >
              Gagan Rajput
            </TypoMotion>
          </motion.div>

          {/* Rotating role — wave effect */}
          <div style={{ height: 28, marginBottom: 24, overflow: "hidden" }}>
            <AnimatePresence mode="wait">
              <motion.p key={idx} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }}
                style={{ fontSize: 16, color: "var(--accent-secondary)", fontFamily: "var(--mono)", fontWeight: 500 }}>
                {roles[idx]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* One-liner */}
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            style={{ fontSize: 15, color: "var(--text-2)", lineHeight: 1.7, maxWidth: 420, marginBottom: 32 }}>
            CS student at NIT Jalandhar shipping production apps with Go, Kotlin, React &amp; TypeScript.
          </motion.p>

          {/* CTAs — Magnetic Hover with gradient buttons */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            style={{ display: "flex", gap: 12, marginBottom: 40 }}>
            <MagneticHover strength={0.4} radius={80}>
              <a href="#projects" className="btn-magnetic btn-gradient" style={{ padding: "11px 24px", borderRadius: 10, fontSize: 13, fontWeight: 600, display: "inline-block", letterSpacing: "0.02em" }}>View Work</a>
            </MagneticHover>
            <MagneticHover strength={0.4} radius={80}>
              <a href="/resume.pdf" download className="btn-magnetic" style={{ padding: "11px 24px", border: "1px solid var(--border-hover)", borderRadius: 10, fontSize: 13, fontWeight: 500, color: "var(--text-2)", display: "inline-block", transition: "all 0.3s", background: "rgba(96, 165, 250, 0.04)" }}>Resume ↓</a>
            </MagneticHover>
          </motion.div>

          {/* Socials — Magnetic tiny icons */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            style={{ display: "flex", gap: 16 }}>
            {[
              { href: "https://github.com/gagansokhal-coder", d: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" },
              { href: "https://linkedin.com/in/gagan-rajput-936409387/", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
              { href: "mailto:gaganrajput1008@gmail.com", d: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", stroke: true },
            ].map((s, i) => (
              <MagneticHover key={i} strength={0.5} radius={50}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-3)", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-3)")}>
                  <svg viewBox="0 0 24 24" style={{ width: 17, height: 17 }} fill={s.stroke ? "none" : "currentColor"} stroke={s.stroke ? "currentColor" : "none"} strokeWidth={s.stroke ? 2 : 0}>
                    <path d={s.d} />
                  </svg>
                </a>
              </MagneticHover>
            ))}
          </motion.div>
        </div>

        {/* Right — Photo with 3D tilt + parallax */}
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.6 }}
          className="flex justify-center lg:justify-end order-first lg:order-last">
          <ScrollParallax speed={-25}>
            <div
              ref={photoRef}
              onMouseMove={handlePhotoMouseMove}
              onMouseLeave={handlePhotoMouseLeave}
              style={{
                width: 280, height: 340, borderRadius: 16, overflow: "hidden",
                border: "1px solid var(--border-hover)", position: "relative",
                transition: "transform 0.3s cubic-bezier(0.23,1,0.32,1)",
                transformStyle: "preserve-3d",
                boxShadow: "0 0 60px -12px rgba(96, 165, 250, 0.15), 0 0 100px -20px rgba(167, 139, 250, 0.1)",
              }}
            >
              <Image src="/gagan.png" alt="Gagan Rajput" fill sizes="280px" className="object-cover" priority />
              {/* Shine overlay — gradient */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                background: "linear-gradient(135deg, rgba(96, 165, 250, 0.12) 0%, transparent 50%, rgba(167, 139, 250, 0.08) 100%)",
                pointerEvents: "none", borderRadius: "inherit",
              }} />
            </div>
          </ScrollParallax>
        </motion.div>
      </div>
    </section>
  );
}
