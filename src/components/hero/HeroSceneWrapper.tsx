"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useEffect, useState } from "react";
import { HeroFallbackOrb } from "./HeroFallbackOrb";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => <HeroFallbackOrb />,
});

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl")
    );
  } catch {
    return false;
  }
}

export function HeroSceneWrapper() {
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") {
      return;
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const webglSupported = hasWebGLSupport();

    const evaluate = () => {
      setCanRender3D(
        !reducedMotionQuery.matches && !mobileQuery.matches && webglSupported
      );
    };

    evaluate();

    reducedMotionQuery.addEventListener("change", evaluate);
    mobileQuery.addEventListener("change", evaluate);

    return () => {
      reducedMotionQuery.removeEventListener("change", evaluate);
      mobileQuery.removeEventListener("change", evaluate);
    };
  }, []);

  if (!canRender3D) {
    return <HeroFallbackOrb />;
  }

  return (
    <SceneErrorBoundary fallback={<HeroFallbackOrb />}>
      <HeroScene3D />
    </SceneErrorBoundary>
  );
}
