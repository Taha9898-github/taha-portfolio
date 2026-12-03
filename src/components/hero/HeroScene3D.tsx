"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function FocalArtifact() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const t = state.clock.elapsedTime;
    const targetX = state.pointer.y * 0.5;
    const targetY = state.pointer.x * 0.65;

    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetX, 0.055);
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      targetY + t * 0.2,
      0.055
    );

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.28;
      outerRingRef.current.rotation.x =
        Math.PI / 2.5 + Math.sin(t * 0.4) * 0.12;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.42;
      innerRingRef.current.rotation.y =
        Math.PI / 3 + Math.cos(t * 0.35) * 0.14;
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 1.6) * 0.04;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.55}>
      <group ref={groupRef}>
        {/* Outer architectural wireframe cage */}
        <mesh>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshBasicMaterial
            color="#60A5FA"
            wireframe
            transparent
            opacity={0.38}
          />
        </mesh>

        {/* Inner iridescent Obsidian + Deep Violet core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.82, 1]} />
          <meshPhysicalMaterial
            color="#11111B"
            emissive="#7C3AED"
            emissiveIntensity={0.62}
            roughness={0.14}
            metalness={0.88}
            clearcoat={1}
            clearcoatRoughness={0.12}
            iridescence={0.9}
            iridescenceIOR={1.4}
          />
        </mesh>

        {/* Primary Electric Blue orbital ring */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 2.5, Math.PI / 6, 0]}>
          <torusGeometry args={[2.02, 0.02, 16, 80]} />
          <meshBasicMaterial color="#3B82F6" transparent opacity={0.72} />
        </mesh>

        {/* Counter-rotating Deep Violet inner orbital ring */}
        <mesh ref={innerRingRef} rotation={[-Math.PI / 3, -Math.PI / 5, 0]}>
          <torusGeometry args={[1.72, 0.015, 16, 72]} />
          <meshBasicMaterial color="#A78BFA" transparent opacity={0.55} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene3D() {
  return (
    <div
      data-testid="hero-scene-3d"
      aria-hidden="true"
      className="h-full w-full"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.65} />
        <pointLight position={[3.5, 3, 4]} intensity={2.6} color="#3B82F6" />
        <pointLight position={[-3.5, -2.5, 3]} intensity={2.2} color="#7C3AED" />
        <pointLight position={[0, 4, -2]} intensity={1.2} color="#60A5FA" />
        <Sparkles
          count={42}
          scale={5.2}
          size={1.6}
          speed={0.35}
          opacity={0.55}
          color="#93C5FD"
        />
        <FocalArtifact />
      </Canvas>
    </div>
  );
}
