"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const N = 1600;
const MORPH_DURATION = 1.8; // seconds spent travelling between shapes
const HOLD_DURATION = 4.5; // seconds a shape stays before morphing again

/* ---------- target shapes the particle cloud morphs between ---------- */

function makeSphere() {
  const pos = new Float32Array(N * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const jitter = 0.74 + Math.random() * 0.5;
    pos[i * 3] = Math.cos(theta) * r * 2.3 * jitter;
    pos[i * 3 + 1] = y * 2.3 * jitter;
    pos[i * 3 + 2] = Math.sin(theta) * r * 2.3 * jitter;
  }
  return pos;
}

function makeTorusKnot() {
  const pos = new Float32Array(N * 3);
  const p = 2;
  const q = 3;
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const core = 2 + Math.cos(q * t);
    pos[i * 3] = core * Math.cos(p * t) * 0.8 + (Math.random() - 0.5) * 0.3;
    pos[i * 3 + 1] = Math.sin(q * t) * 0.8 + (Math.random() - 0.5) * 0.3;
    pos[i * 3 + 2] = core * Math.sin(p * t) * 0.8 + (Math.random() - 0.5) * 0.3;
  }
  return pos;
}

function makeHelix() {
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const strand = i % 2;
    const f = i / N;
    const t = f * Math.PI * 6 + (strand ? Math.PI : 0);
    pos[i * 3] = Math.cos(t) * 1.2 + (Math.random() - 0.5) * 0.16;
    pos[i * 3 + 1] = f * 4.6 - 2.3 + (Math.random() - 0.5) * 0.16;
    pos[i * 3 + 2] = Math.sin(t) * 1.2 + (Math.random() - 0.5) * 0.16;
  }
  return pos;
}

function makeWave() {
  const pos = new Float32Array(N * 3);
  const side = 40; // 40 x 40 = 1600
  for (let i = 0; i < N; i++) {
    const ix = i % side;
    const iz = Math.floor(i / side);
    const x = (ix / (side - 1) - 0.5) * 5.8;
    const z = (iz / (side - 1) - 0.5) * 3.4;
    pos[i * 3] = x;
    pos[i * 3 + 1] =
      Math.sin((ix / (side - 1)) * Math.PI * 2) * 0.55 +
      Math.cos((iz / (side - 1)) * Math.PI * 2) * 0.55;
    pos[i * 3 + 2] = z;
  }
  return pos;
}

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* ---------- soft round sprite so points glow instead of squares ---------- */

function makeGlowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.6)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function MorphingCloud({ reduceMotion }: { reduceMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const geomRef = useRef<THREE.BufferGeometry>(null);
  const pointer = useRef({ x: 0, y: 0 });
  // start already "settled" on the first shape (sphere). The very first morph
  // then travels 0 -> 1; if we seeded to:1 here the first transition would snap
  // the cloud straight to shape 1 before easing, causing a visible jump.
  const morph = useRef({ from: 0, to: 0, t: 1, wait: 0 });
  const { viewport } = useThree();

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const { shapes, positions, colors, glow } = useMemo(() => {
    const shapeList = [makeSphere(), makeTorusKnot(), makeHelix(), makeWave()];
    const col = new Float32Array(N * 3);
    const violet = new THREE.Color("#96a8ff");
    const amber = new THREE.Color("#ffb454");
    const dim = new THREE.Color("#5a68b0");
    for (let i = 0; i < N; i++) {
      const roll = (i * 7919) % 100;
      const c = roll < 9 ? amber : roll < 45 ? violet : dim;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return {
      shapes: shapeList,
      positions: shapeList[0].slice(),
      colors: col,
      glow: makeGlowTexture(),
    };
  }, []);

  useFrame((_, rawDelta) => {
    const g = group.current;
    if (!g || reduceMotion) return;
    const delta = Math.min(rawDelta, 0.05);

    g.rotation.y += delta * 0.12;
    g.rotation.x = THREE.MathUtils.lerp(
      g.rotation.x,
      0.25 + pointer.current.y * 0.35,
      0.045
    );
    g.rotation.z = THREE.MathUtils.lerp(
      g.rotation.z,
      -pointer.current.x * 0.22,
      0.045
    );
    // nudge the cloud right on wide screens so it lives beside the headline
    g.position.x = THREE.MathUtils.lerp(
      g.position.x,
      viewport.width > 9 ? 1.4 : 0,
      0.04
    );

    if (rings.current) {
      rings.current.rotation.z -= delta * 0.06;
      rings.current.rotation.x = g.rotation.x * 0.5;
    }

    // shape morph scheduler
    const m = morph.current;
    if (m.t < 1) {
      m.t = Math.min(1, m.t + delta / MORPH_DURATION);
      const e = easeInOutCubic(m.t);
      const from = shapes[m.from];
      const to = shapes[m.to];
      const attr = geomRef.current?.attributes.position as
        | THREE.BufferAttribute
        | undefined;
      if (attr) {
        const arr = attr.array as Float32Array;
        for (let i = 0; i < arr.length; i++) {
          arr[i] = from[i] + (to[i] - from[i]) * e;
        }
        attr.needsUpdate = true;
      }
    } else {
      m.wait += delta;
      if (m.wait > HOLD_DURATION) {
        m.wait = 0;
        m.from = m.to;
        m.to = (m.to + 1) % shapes.length;
        m.t = 0;
      }
    }
  });

  return (
    <group ref={group} rotation={[0.25, 0, -0.08]}>
      <points>
        <bufferGeometry ref={geomRef}>
          <bufferAttribute
            attach="attributes-position"
            count={N}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={N}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          map={glow}
          vertexColors
          transparent
          opacity={0.95}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* orbit lines framing the cloud */}
      <group ref={rings}>
        <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
          <torusGeometry args={[2.85, 0.006, 8, 160]} />
          <meshBasicMaterial color="#8fa3ff" transparent opacity={0.22} />
        </mesh>
        <mesh rotation={[Math.PI / 1.7, -0.5, 0.4]}>
          <torusGeometry args={[2.4, 0.005, 8, 160]} />
          <meshBasicMaterial color="#ffb454" transparent opacity={0.3} />
        </mesh>
      </group>
    </group>
  );
}

export default function HeroScene() {
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <MorphingCloud reduceMotion={reduceMotion} />
    </Canvas>
  );
}
