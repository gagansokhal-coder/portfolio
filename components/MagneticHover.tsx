"use client";

import { useRef, useCallback, ReactNode } from "react";
import gsap from "gsap";

interface MagneticHoverProps {
  children: ReactNode;
  strength?: number;       // magnetic pull strength (default 0.3)
  radius?: number;         // activation radius in px (default 100)
  className?: string;
  style?: React.CSSProperties;
  as?: React.ElementType;
}

export default function MagneticHover({
  children,
  strength = 0.3,
  radius = 100,
  className = "",
  style,
  as: Tag = "div",
}: MagneticHoverProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const dist = Math.sqrt(distX * distX + distY * distY);

      if (dist < radius) {
        gsap.to(ref.current, {
          x: distX * strength,
          y: distY * strength,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    },
    [strength, radius]
  );

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.3)",
    });
  }, []);

  return (
    <Tag
      ref={ref}
      data-magnetic
      className={className}
      style={{ display: "inline-block", ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </Tag>
  );
}
