"use client";

import { type MouseEvent, type ReactNode, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Scroll-triggered fade-up reveal that disables motion when prefers-reduced-motion is active.
 */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
}: RevealProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (prefersReducedMotion) {
    return (
      <div data-reduced-motion="true" className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-reduced-motion="false"
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Interactive dark-studio card with a pointer-tracking radial spotlight.
 * Falls back to a static card when prefers-reduced-motion is active.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(59, 130, 246, 0.16)",
}: SpotlightCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (prefersReducedMotion) return;
    setPointer((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      data-reduced-motion={prefersReducedMotion ? "true" : "false"}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#0E0E14]/90 transition-colors hover:border-[#3B82F6]/40 hover:shadow-lg hover:shadow-[#3B82F6]/10 ${className}`.trim()}
    >
      {!prefersReducedMotion && (
        <div
          data-testid="spotlight-overlay"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pointer.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${pointer.x}px ${pointer.y}px, ${spotlightColor}, transparent 75%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
