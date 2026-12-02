"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

export function AmbientEffects() {
  const shouldReduceMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setHasFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || !hasFinePointer) return;
    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX - 240);
      mouseY.set(e.clientY - 240);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [shouldReduceMotion, hasFinePointer, mouseX, mouseY]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <>
      <motion.div
        data-testid="scroll-progress-bar"
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-right bg-gradient-to-l from-[#3B82F6] via-[#60A5FA] to-[#7C3AED]"
      />

      {hasFinePointer && (
        <motion.div
          data-testid="cursor-aura"
          aria-hidden="true"
          style={{ x: smoothX, y: smoothY }}
          className="pointer-events-none fixed top-0 left-0 z-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.09)_0%,rgba(124,58,237,0.05)_42%,transparent_72%)] blur-2xl"
        />
      )}
    </>
  );
}
