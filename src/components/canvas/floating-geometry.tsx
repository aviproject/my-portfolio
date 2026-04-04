"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function GeometricShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const innerMeshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Parallax animation & Gentle rotation
  useFrame((state, delta) => {
    // Continuous rotation
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15;
      meshRef.current.rotation.y += delta * 0.2;
    }
    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.x -= delta * 0.2;
      innerMeshRef.current.rotation.y -= delta * 0.15;
    }
    
    // Parallax effect following mouse using lerp for smooth transition
    if (groupRef.current) {
      const targetX = (state.pointer.x * state.viewport.width) / 10;
      const targetY = (state.pointer.y * state.viewport.height) / 10;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX + 2, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1.5}>
        {/* Outer Minimal Wireframe */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[2.8, 1]} />
          <meshPhysicalMaterial
            color="#64748b"
            wireframe={true}
            transparent={true}
            opacity={0.3}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
        
        {/* Inner Solid Tech Object */}
        <mesh ref={innerMeshRef}>
          <icosahedronGeometry args={[1.6, 0]} />
          <meshPhysicalMaterial
            color="#2563eb"
            transparent={true}
            opacity={0.15}
            roughness={0.1}
            metalness={0.9}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      </Float>
    </group>
  );
}

export function FloatingGeometry() {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none opacity-80 mix-blend-multiply dark:mix-blend-screen">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
        {/* Elegant Lighting Setup */}
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
        <spotLight position={[-10, -10, -5]} intensity={3} color="#3b82f6" />
        
        {/* Geometry Container */}
        <GeometricShape />
      </Canvas>
    </div>
  );
}
