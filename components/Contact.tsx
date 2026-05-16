"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import MagneticHover from "./MagneticHover";
import TypoMotion from "./TypoMotion";

const EMAILJS_SERVICE_ID = "service_portfolio";
const EMAILJS_TEMPLATE_ID = "template_contact";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("sending");
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY);
      setStatus("success");
      formRef.current.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const getBtnStyle = () => {
    if (status === "success") return { background: "#34d399", boxShadow: "0 0 20px rgba(52, 211, 153, 0.3)" };
    if (status === "error") return { background: "#ef4444", boxShadow: "0 0 20px rgba(239, 68, 68, 0.3)" };
    return { background: "var(--gradient-primary)", boxShadow: "0 0 20px rgba(96, 165, 250, 0.15)" };
  };

  return (
    <section id="contact" style={{ padding: "140px 24px", position: "relative" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ marginBottom: 48 }}>
          <p style={{ fontFamily: "var(--mono)", fontSize: 12, fontWeight: 500, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Contact</p>
          <TypoMotion as="h2" variant="words" stagger={0.08} duration={0.5} scrollTriggered
            style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 8, fontFamily: "var(--font-heading)" }}>
            Let&apos;s Connect
          </TypoMotion>
          <p style={{ fontSize: 15, color: "var(--text-2)", maxWidth: 380 }}>
            Open to internships, collabs, and tech conversations.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 48 }} className="md:!grid-cols-[1.2fr_1fr]">
          <motion.form ref={formRef} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <input type="text" name="from_name" placeholder="Name" className="contact-input" required />
              <input type="email" name="from_email" placeholder="Email" className="contact-input" required />
            </div>
            <textarea name="message" placeholder="Message" rows={4} className="contact-input" style={{ resize: "none" }} required />
            <MagneticHover strength={0.3} radius={80}>
              <button type="submit" disabled={status === "sending"}
                className="btn-magnetic"
                style={{
                  width: "100%", padding: "12px 0", color: "#fff", borderRadius: 10,
                  fontSize: 13, fontWeight: 600, border: "none",
                  cursor: status === "sending" ? "not-allowed" : "pointer",
                  opacity: status === "sending" ? 0.6 : 1,
                  transition: "all 0.3s",
                  letterSpacing: "0.02em",
                  ...getBtnStyle(),
                }}>
                {status === "idle" && "Send Message"}
                {status === "sending" && "Sending..."}
                {status === "success" && "✓ Sent!"}
                {status === "error" && "Failed — Try Again"}
              </button>
            </MagneticHover>
          </motion.form>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {[
              { l: "Email", v: "gaganrajput1008@gmail.com", h: "mailto:gaganrajput1008@gmail.com" },
              { l: "GitHub", v: "gagansokhal-coder", h: "https://github.com/gagansokhal-coder" },
              { l: "LinkedIn", v: "gagan-rajput", h: "https://linkedin.com/in/gagan-rajput-936409387/" },
            ].map((item) => (
              <MagneticHover key={item.l} strength={0.2} radius={60}>
                <a href={item.h} target={item.h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  className="link-underline"
                  style={{ transition: "opacity 0.2s", display: "inline-block" }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}>
                  <p style={{ fontSize: 12, color: "var(--accent)", marginBottom: 2, fontWeight: 500 }}>{item.l}</p>
                  <p style={{ fontSize: 14, color: "var(--text-2)" }}>{item.v}</p>
                </a>
              </MagneticHover>
            ))}
            <div>
              <p style={{ fontSize: 12, color: "var(--accent)", marginBottom: 2, fontWeight: 500 }}>Location</p>
              <p style={{ fontSize: 14, color: "var(--text-2)" }}>NIT Jalandhar, Punjab, India</p>
            </div>
            <div>
              <p style={{ fontSize: 12, color: "var(--accent)", marginBottom: 2, fontWeight: 500 }}>Languages</p>
              <p style={{ fontSize: 14, color: "var(--text-2)" }}>Hindi (Native) · English (Professional)</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
