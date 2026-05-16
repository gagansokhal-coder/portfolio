"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticHover from "./MagneticHover";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const t = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(t > 0 ? (window.scrollY / t) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <motion.nav
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
        className={`navbar fixed top-0 left-0 right-0 z-50 ${scrolled ? "scrolled" : ""}`}
      >
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <MagneticHover strength={0.3} radius={60}>
            <a href="#" className="gradient-text" style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.02em", fontFamily: "var(--font-heading)" }}>
              Gagan Rajput
            </a>
          </MagneticHover>
          <div className="hidden md:flex" style={{ gap: 32 }}>
            {links.map((l) => (
              <MagneticHover key={l.href} strength={0.4} radius={50}>
                <a href={l.href} className="link-underline" style={{ fontSize: 13, color: "var(--text-3)", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-3)")}
                >
                  {l.label}
                </a>
              </MagneticHover>
            ))}
          </div>
          <button onClick={() => setOpen(!open)} className="md:hidden" aria-label="Menu" style={{ background: "none", border: "none", cursor: "pointer", padding: 8 }}>
            <div style={{ width: 16, height: 12, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <motion.span animate={open ? { rotate: 45, y: 5 } : {}} style={{ display: "block", width: 16, height: 1.5, background: "var(--accent)" }} />
              <motion.span animate={open ? { opacity: 0 } : {}} style={{ display: "block", width: 16, height: 1.5, background: "var(--accent)" }} />
              <motion.span animate={open ? { rotate: -45, y: -5 } : {}} style={{ display: "block", width: 16, height: 1.5, background: "var(--accent)" }} />
            </div>
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} style={{ overflow: "hidden", borderTop: "1px solid var(--border)" }} className="md:hidden">
              <div style={{ padding: "12px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
                {links.map((l) => (
                  <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ fontSize: 14, color: "var(--text-2)", transition: "color 0.2s" }}>
                    {l.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
