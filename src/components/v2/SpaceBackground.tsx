"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const STARS = 420;
const DUST = 70;

function scatter(count: number, spread: THREE.Vector3, zNear: number, zFar: number) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * spread.x;
    pos[i * 3 + 1] = (Math.random() - 0.5) * spread.y;
    pos[i * 3 + 2] = -(zNear + Math.random() * (zFar - zNear));
  }
  return pos;
}

function Field({ reduceMotion }: { reduceMotion: boolean }) {
  const starsRef = useRef<THREE.Group>(null);
  const dustRef = useRef<THREE.Points>(null);

  const { starPos, dustPos } = useMemo(
    () => ({
      starPos: scatter(STARS, new THREE.Vector3(30, 44, 0), 4, 22),
      dustPos: scatter(DUST, new THREE.Vector3(26, 40, 0), 3, 14),
    }),
    []
  );

  useFrame((state, delta) => {
    const g = starsRef.current;
    if (!g) return;
    // parallax: the field drifts up slower than the page scrolls
    g.position.y = window.scrollY * 0.0022;
    if (!reduceMotion) {
      g.rotation.z += delta * 0.004;
      if (dustRef.current) {
        const m = dustRef.current.material as THREE.PointsMaterial;
        m.opacity = 0.22 + Math.sin(state.clock.elapsedTime * 0.6) * 0.08;
      }
    }
  });

  return (
    <group ref={starsRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={STARS}
            array={starPos}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#aab6e8"
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={DUST}
            array={dustPos}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.16}
          color="#ffb454"
          transparent
          opacity={0.25}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function SpaceBackground() {
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 55 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <Field reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
