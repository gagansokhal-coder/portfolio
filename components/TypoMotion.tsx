"use client";

import { useRef, useEffect, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TypoMotionProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  variant?: "chars" | "words" | "lines" | "wave";
  stagger?: number;
  duration?: number;
  delay?: number;
  /** If true, triggers on scroll into view. If false, plays on mount */
  scrollTriggered?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function TypoMotion({
  children,
  as: Tag = "span",
  variant = "chars",
  stagger = 0.03,
  duration = 0.6,
  delay = 0,
  scrollTriggered = false,
  className = "",
  style,
}: TypoMotionProps) {
  const ref = useRef<any>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!ref.current || hasAnimated.current) return;
    hasAnimated.current = true;

    const el = ref.current;
    const text = children;

    // Split text based on variant
    let units: string[];
    if (variant === "chars") {
      units = text.split("");
    } else if (variant === "words" || variant === "wave") {
      units = text.split(" ");
    } else {
      units = text.split("\n");
    }

    // Create spans
    el.innerHTML = units
      .map((unit, i) => {
        const content = variant === "chars" ? (unit === " " ? "&nbsp;" : unit) : unit;
        const separator = variant === "chars" ? "" : "&nbsp;";
        return `<span class="typo-unit" data-idx="${i}" style="display:inline-block;opacity:0;transform:translateY(20px)">${content}${i < units.length - 1 ? separator : ""}</span>`;
      })
      .join("");

    const unitEls = el.querySelectorAll(".typo-unit");

    const animProps: gsap.TweenVars = {
      opacity: 1,
      y: 0,
      duration,
      stagger: variant === "wave"
        ? {
            each: stagger,
            from: "start",
            ease: "sine.inOut",
          }
        : stagger,
      ease: "power3.out",
      delay,
    };

    if (variant === "wave") {
      // Add a subtle scale pulse for wave effect
      animProps.scale = 1;
      unitEls.forEach((el: Element) => {
        (el as HTMLElement).style.transform = "translateY(30px) scale(0.8)";
      });
    }

    if (scrollTriggered) {
      gsap.to(unitEls, {
        ...animProps,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    } else {
      gsap.to(unitEls, animProps);
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, [children, variant, stagger, duration, delay, scrollTriggered]);

  return (
    <Tag
      ref={ref}
      className={`typo-motion ${className}`}
      style={{ display: "inline-block", overflow: "hidden", ...style }}
      aria-label={children}
    >
      {children}
    </Tag>
  );
}
