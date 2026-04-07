"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function ParticleField() {
  const ref = useRef<THREE.Points>(null);

  // Reduced count for a subtler, less distracting field
  const positions = useMemo(() => {
    const count = 1200;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const r = 8 + Math.random() * 45;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  // Slower drift for a calmer feel
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.03;
      ref.current.rotation.y -= delta * 0.045;

      const targetX = (state.pointer.x * state.viewport.width) / 20;
      const targetY = (state.pointer.y * state.viewport.height) / 20;
      ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, targetX, 0.015);
      ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetY, 0.015);
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#6b7fa3" /* Muted steel-blue — blends with dark bg */
          size={0.04}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.35}
        />
      </Points>
    </group>
  );
}

export function Global3DBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-50">
      {/* Canvas with particles */}
      <Canvas camera={{ position: [0, 0, 1] }}>
        <ParticleField />
      </Canvas>

      {/* Gradient overlays — keep text readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, hsl(var(--background)) 0%, transparent 20%, transparent 80%, hsl(var(--background)) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, hsl(var(--background) / 0.7) 100%)",
        }}
      />
    </div>
  );
}
