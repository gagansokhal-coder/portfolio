"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

interface MorphingSVGProps {
  color?: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  duration?: number;
}

// Organic blob paths for morphing
const blobPaths = [
  "M44.5,-76.3C56.9,-69.2,65.8,-55.8,73.1,-41.7C80.4,-27.6,86.1,-13.8,85.4,-0.4C84.7,13,77.6,26,68.6,37.2C59.6,48.3,48.8,57.6,36.5,64.2C24.2,70.8,10.6,74.6,-2.7,78.6C-16,82.6,-28.9,86.8,-40.5,82.2C-52.1,77.5,-62.4,63.9,-70.4,49.6C-78.4,35.3,-84.2,20.3,-83.3,5.9C-82.4,-8.5,-75,-22.4,-66.4,-34.2C-57.8,-46,-48,-55.7,-36.5,-63.3C-25,-70.9,-12.5,-76.5,1.8,-79.6C16.2,-82.7,32.2,-83.4,44.5,-76.3Z",
  "M38.9,-67.3C49.8,-59.5,57.7,-47.8,64.5,-35.2C71.3,-22.6,77,-9.1,76.4,3.9C75.8,17,69,33.4,59.2,44.8C49.4,56.3,36.6,62.7,23.2,68.2C9.8,73.7,-4.2,78.2,-17.8,76.2C-31.3,74.2,-44.3,65.7,-55.3,55C-66.2,44.3,-75,31.3,-78.2,16.8C-81.3,2.3,-78.7,-13.7,-72.2,-27.2C-65.8,-40.7,-55.4,-51.7,-43.2,-59C-31,-66.3,-17,-69.8,-1.5,-67.3C14,-64.8,28,-75.1,38.9,-67.3Z",
  "M42.7,-73.5C54.4,-66.5,62.4,-53.5,69.6,-39.8C76.8,-26.2,83.2,-11.8,82.5,2C81.7,15.7,73.9,28.8,65.2,40.8C56.5,52.7,47,63.5,35.1,70.1C23.2,76.7,9,79.1,-5.1,78.8C-19.1,78.6,-32.9,75.6,-44.1,68.2C-55.3,60.8,-63.8,49,-70.5,36C-77.2,23,-82.1,8.7,-80.3,-4.6C-78.5,-17.9,-70,-30.2,-60.3,-40.3C-50.6,-50.5,-39.7,-58.5,-28,-64.3C-16.3,-70.1,-3.8,-73.7,7.8,-74.8C19.4,-75.8,31,-80.6,42.7,-73.5Z",
  "M36.2,-62.5C46.5,-55.7,54,-44.2,61.2,-31.8C68.3,-19.3,75.2,-5.9,74.6,7C74.1,19.9,66.2,32.4,56.8,42.8C47.4,53.2,36.5,61.5,24.1,67.2C11.7,72.9,-2.3,76.1,-15.7,73.6C-29.1,71.1,-42,62.9,-52.1,52.2C-62.2,41.5,-69.6,28.2,-73.5,13.6C-77.3,-1,-77.8,-17,-71.7,-29.6C-65.6,-42.3,-53.1,-51.7,-39.8,-57.1C-26.6,-62.5,-12.7,-63.9,0.8,-65.3C14.4,-66.7,25.9,-69.3,36.2,-62.5Z",
];

export default function MorphingSVG({
  color = "var(--accent)",
  size = 600,
  className = "",
  style,
  duration = 8,
}: MorphingSVGProps) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!pathRef.current) return;

    // Create a GSAP timeline that cycles through blob shapes
    const tl = gsap.timeline({ repeat: -1, yoyo: true });

    blobPaths.forEach((path, i) => {
      if (i === 0) return; // skip first — it's the initial state
      tl.to(pathRef.current, {
        attr: { d: path },
        duration: duration,
        ease: "sine.inOut",
      });
    });

    // Slow rotation
    gsap.to(pathRef.current?.closest("svg"), {
      rotation: 360,
      duration: duration * blobPaths.length * 2,
      repeat: -1,
      ease: "none",
      transformOrigin: "center center",
    });

    return () => {
      tl.kill();
    };
  }, [duration]);

  return (
    <div
      className={`morphing-svg ${className}`}
      style={{
        width: size,
        height: size,
        position: "absolute",
        pointerEvents: "none",
        ...style,
      }}
    >
      <svg
        viewBox="-100 -100 200 200"
        style={{ width: "100%", height: "100%", overflow: "visible" }}
      >
        <defs>
          <radialGradient id="blob-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="0.12" />
            <stop offset="50%" stopColor={color} stopOpacity="0.05" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          ref={pathRef}
          d={blobPaths[0]}
          fill="url(#blob-gradient)"
          style={{ willChange: "d", filter: "blur(40px)" }}
          transform="scale(1)"
        />
      </svg>
    </div>
  );
}
