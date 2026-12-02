"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function FocalArtifact() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const targetX = state.pointer.y * 0.45;
    const targetY = state.pointer.x * 0.55;

    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetX, 0.06);
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      targetY + state.clock.elapsedTime * 0.22,
      0.06
    );

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer wireframe icosahedron */}
      <mesh>
        <icosahedronGeometry args={[1.42, 1]} />
        <meshBasicMaterial
          color="#60A5FA"
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Inner metallic Obsidian + Deep Violet core */}
      <mesh>
        <icosahedronGeometry args={[0.84, 0]} />
        <meshStandardMaterial
          color="#14141E"
          emissive="#7C3AED"
          emissiveIntensity={0.55}
          roughness={0.22}
          metalness={0.85}
        />
      </mesh>

      {/* Orbital accent ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.6, Math.PI / 6, 0]}>
        <torusGeometry args={[1.95, 0.022, 16, 64]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.65} />
      </mesh>
    </group>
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
        camera={{ position: [0, 0, 5], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 4]} intensity={2.2} color="#3B82F6" />
        <pointLight position={[-3, -2, 3]} intensity={1.8} color="#7C3AED" />
        <FocalArtifact />
      </Canvas>
    </div>
  );
}
