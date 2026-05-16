"use client";

import MagneticHover from "./MagneticHover";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "24px", position: "relative" }}>
      {/* Subtle glow line at top */}
      <div style={{
        position: "absolute", top: -1, left: "50%", transform: "translateX(-50%)",
        width: 200, height: 1,
        background: "linear-gradient(90deg, transparent, var(--accent), transparent)",
        opacity: 0.3,
      }} />
      <div style={{ maxWidth: 960, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <p style={{ fontSize: 12, color: "var(--text-3)" }} suppressHydrationWarning>
          © {new Date().getFullYear()} Gagan Rajput
        </p>
        <div style={{ display: "flex", gap: 20 }}>
          {[
            { l: "GitHub", h: "https://github.com/gagansokhal-coder" },
            { l: "LinkedIn", h: "https://linkedin.com/in/gagan-rajput-936409387/" },
            { l: "Email", h: "mailto:gaganrajput1008@gmail.com" },
          ].map((link) => (
            <MagneticHover key={link.l} strength={0.4} radius={40}>
              <a href={link.h} target={link.h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                className="link-underline"
                style={{ fontSize: 12, color: "var(--text-3)", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-3)")}>
                {link.l}
              </a>
            </MagneticHover>
          ))}
        </div>
      </div>
    </footer>
  );
}
