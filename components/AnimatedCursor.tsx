"use client";

import { useEffect, useRef, useCallback } from "react";

const TRAIL_LENGTH = 12;

export default function AnimatedCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);
  const isVisible = useRef(false);
  const isHovering = useRef(false);
  const isClicking = useRef(false);

  const setTrailRef = useCallback((el: HTMLDivElement | null, index: number) => {
    if (el) trailRefs.current[index] = el;
  }, []);

  useEffect(() => {
    // Only check for pointer: coarse (phones/tablets without a mouse)
    // Do NOT check ontouchstart — many Windows laptops have both touch + mouse
    const isCoarseOnly = window.matchMedia("(pointer: coarse) and (hover: none)").matches;
    if (isCoarseOnly) return;

    // ── The custom cursor is active — hide the system cursor via JS ──
    document.documentElement.classList.add("custom-cursor-active");

    const pos = { x: -100, y: -100 };
    const prevPos = { x: -100, y: -100 };
    const dotPos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    const glowPos = { x: -100, y: -100 };

    // Velocity trail positions
    const trail: { x: number; y: number; opacity: number }[] = Array.from(
      { length: TRAIL_LENGTH },
      () => ({ x: -100, y: -100, opacity: 0 })
    );

    let velocity = 0;

    // ── Helper to update dot/ring/glow visibility directly via DOM ──
    const setVisibility = (visible: boolean) => {
      isVisible.current = visible;
      const opacity = visible ? "1" : "0";
      if (dotRef.current) dotRef.current.style.opacity = opacity;
      if (ringRef.current) ringRef.current.style.opacity = opacity;
      if (glowRef.current) glowRef.current.style.opacity = visible ? "0.25" : "0";
    };

    const setHover = (hovering: boolean) => {
      isHovering.current = hovering;
      if (dotRef.current) {
        dotRef.current.style.width = hovering ? "10px" : "8px";
        dotRef.current.style.height = hovering ? "10px" : "8px";
        dotRef.current.style.background = hovering
          ? "linear-gradient(135deg, #60a5fa, #a78bfa)"
          : "#ffffff";
      }
      if (ringRef.current) {
        ringRef.current.style.width = hovering ? "52px" : "36px";
        ringRef.current.style.height = hovering ? "52px" : "36px";
        ringRef.current.style.borderColor = hovering
          ? "#a78bfa"
          : "rgba(96, 165, 250, 0.5)";
      }
      if (glowRef.current) {
        glowRef.current.style.width = hovering ? "90px" : "60px";
        glowRef.current.style.height = hovering ? "90px" : "60px";
        glowRef.current.style.opacity = hovering ? "0.5" : "0.25";
        glowRef.current.style.background = hovering
          ? "linear-gradient(135deg, #60a5fa, #a78bfa)"
          : "#60a5fa";
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      prevPos.x = pos.x;
      prevPos.y = pos.y;
      pos.x = e.clientX;
      pos.y = e.clientY;

      const dx = pos.x - prevPos.x;
      const dy = pos.y - prevPos.y;
      velocity = Math.min(Math.sqrt(dx * dx + dy * dy), 80);

      if (!isVisible.current) setVisibility(true);
    };

    const onMouseDown = () => {
      isClicking.current = true;
      if (dotRef.current) {
        dotRef.current.style.width = "14px";
        dotRef.current.style.height = "14px";
      }
      if (ringRef.current) {
        ringRef.current.style.borderWidth = "3px";
      }
    };

    const onMouseUp = () => {
      isClicking.current = false;
      if (dotRef.current) {
        const s = isHovering.current ? "10px" : "8px";
        dotRef.current.style.width = s;
        dotRef.current.style.height = s;
      }
      if (ringRef.current) {
        ringRef.current.style.borderWidth = "1.5px";
      }
    };

    const onMouseLeave = () => setVisibility(false);
    const onMouseEnter = () => setVisibility(true);

    const onMouseOverCapture = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverable = target.closest(
        "a, button, [data-magnetic], [data-cursor-hover], input, textarea, .project-card"
      );
      setHover(!!hoverable);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseover", onMouseOverCapture);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);

    // ── Animation loop — pure refs, no React state, no re-renders ──
    let raf: number;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      dotPos.x = lerp(dotPos.x, pos.x, 0.35);
      dotPos.y = lerp(dotPos.y, pos.y, 0.35);
      ringPos.x = lerp(ringPos.x, pos.x, 0.12);
      ringPos.y = lerp(ringPos.y, pos.y, 0.12);
      glowPos.x = lerp(glowPos.x, pos.x, 0.06);
      glowPos.y = lerp(glowPos.y, pos.y, 0.06);

      // Velocity trail
      for (let i = TRAIL_LENGTH - 1; i > 0; i--) {
        trail[i].x = trail[i - 1].x;
        trail[i].y = trail[i - 1].y;
        trail[i].opacity = trail[i - 1].opacity * 0.85;
      }
      trail[0].x = dotPos.x;
      trail[0].y = dotPos.y;
      trail[0].opacity = Math.min(velocity / 40, 1);
      velocity *= 0.92;

      // Apply transforms directly to DOM (bypasses React entirely)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.x}px, ${dotPos.y}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${glowPos.x}px, ${glowPos.y}px) translate(-50%, -50%)`;
      }

      for (let i = 0; i < TRAIL_LENGTH; i++) {
        const el = trailRefs.current[i];
        if (el) {
          const size = Math.max(2, 6 - i * 0.4);
          el.style.transform = `translate(${trail[i].x}px, ${trail[i].y}px) translate(-50%, -50%)`;
          el.style.width = `${size}px`;
          el.style.height = `${size}px`;
          el.style.opacity = `${trail[i].opacity * 0.5}`;
        }
      }

      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("custom-cursor-active");
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseover", onMouseOverCapture);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
    };
  }, []); // ← empty deps: runs once, never re-creates

  return (
    <>
      {/* Velocity trail dots */}
      {Array.from({ length: TRAIL_LENGTH }, (_, i) => (
        <div
          key={`trail-${i}`}
          ref={(el) => setTrailRef(el, i)}
          className="cursor-trail-dot"
          style={{ opacity: 0 }}
        />
      ))}
      {/* Glow */}
      <div
        ref={glowRef}
        className="cursor-glow"
        style={{ opacity: 0 }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{ opacity: 0, width: 36, height: 36 }}
      />
      {/* Dot */}
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ opacity: 0, width: 8, height: 8, background: "#ffffff" }}
      />
    </>
  );
}
