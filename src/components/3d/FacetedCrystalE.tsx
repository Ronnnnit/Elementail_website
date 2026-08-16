"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function FacetedCrystalE({ mousePos }: { mousePos: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const outerMeshRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);

  // Faceted origami crystal geometry
  const crystalGeometry = React.useMemo(() => {
    return new THREE.OctahedronGeometry(1.65, 0); // sharp low-poly facets
  }, []);

  const innerGeometry = React.useMemo(() => {
    return new THREE.IcosahedronGeometry(0.95, 0);
  }, []);

  useFrame((state, delta) => {
    // Check prefers-reduced-motion accessibility preference
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    if (groupRef.current) {
      // Smooth ambient rotation
      groupRef.current.rotation.y += delta * 0.4;
      groupRef.current.rotation.x += delta * 0.2;

      // Parallax mouse tilt towards cursor position
      const targetRotationX = mousePos.y * 0.45;
      const targetRotationY = mousePos.x * 0.45;

      groupRef.current.rotation.x += (targetRotationX - groupRef.current.rotation.x) * 0.06;
      groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y) * 0.06;
    }

    if (outerMeshRef.current) {
      outerMeshRef.current.rotation.z += delta * 0.25;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.6;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.3;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Outer Refractive Glass Crystal */}
      <mesh ref={outerMeshRef} geometry={crystalGeometry}>
        <meshPhysicalMaterial
          color="#a855f7"
          emissive="#5b21b6"
          emissiveIntensity={0.5}
          roughness={0.05}
          metalness={0.25}
          transmission={0.88}
          thickness={1.8}
          ior={1.75}
          flatShading={true}
          transparent={true}
          opacity={0.92}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          reflectivity={0.9}
        />
      </mesh>

      {/* Inner Glowing Electric Violet Core */}
      <mesh ref={innerCoreRef} geometry={innerGeometry} scale={0.72}>
        <meshStandardMaterial
          color="#d8b4fe"
          emissive="#7c3aed"
          emissiveIntensity={2.2}
          roughness={0.15}
          metalness={0.5}
          flatShading={true}
        />
      </mesh>

      {/* Orbiting Faceted Crystal Fragment Ring */}
      <group ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        {[0, (Math.PI * 2) / 4, (Math.PI * 4) / 4, (Math.PI * 6) / 4].map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 2.8, Math.sin(angle) * 2.8, 0]}
            scale={0.28}
          >
            <tetrahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#f3f0ff"
              emissive="#a855f7"
              emissiveIntensity={1.5}
              flatShading={true}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
