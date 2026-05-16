"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TextRevealProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  /** If true, wraps in a pinned container for scrollytelling */
  pinned?: boolean;
  /** Pin duration in viewport heights (default 2) */
  pinDuration?: number;
}

export default function TextReveal({
  text,
  className = "",
  style,
  pinned = false,
  pinDuration = 2,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!textRef.current || !containerRef.current) return;

    // Split text into words and wrap each in a span
    const words = text.split(" ");
    textRef.current.innerHTML = words
      .map((word) => `<span class="reveal-word" style="display:inline-block;opacity:0.12;transition:none">${word}&nbsp;</span>`)
      .join("");

    const wordEls = textRef.current.querySelectorAll(".reveal-word");

    const trigger: ScrollTrigger.Vars = {
      trigger: containerRef.current,
      start: "top 70%",
      end: pinned ? `+=${window.innerHeight * pinDuration}` : "bottom 30%",
      scrub: 0.8,
      ...(pinned && { pin: true }),
    };

    const tl = gsap.timeline({ scrollTrigger: trigger });

    tl.to(wordEls, {
      opacity: 1,
      stagger: 0.05,
      duration: 0.3,
      ease: "power2.out",
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [text, pinned, pinDuration]);

  return (
    <div ref={containerRef} className={`text-reveal-container ${className}`} style={style}>
      <p
        ref={textRef}
        style={{
          fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
          lineHeight: 1.8,
          color: "var(--text-1)",
          fontWeight: 400,
          letterSpacing: "-0.01em",
        }}
      />
    </div>
  );
}
