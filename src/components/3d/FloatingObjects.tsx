"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, type Group, type Mesh } from "three";
import { createCodeTexture, createLabelTexture } from "./textures";

export type SceneQuality = "high" | "low";

const ORBIT_LABELS: { label: string; accent: string }[] = [
  { label: "PHP", accent: "#8B5CF6" },
  { label: "React", accent: "#22D3EE" },
  { label: "TS", accent: "#3B82F6" },
  { label: "Python", accent: "#A78BFA" },
  { label: "AI", accent: "#22D3EE" },
];

/** Deterministic pseudo-random generator so particles are stable across renders. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Laptop() {
  const codeTexture = useMemo(() => createCodeTexture(), []);
  useEffect(() => () => codeTexture.dispose(), [codeTexture]);

  return (
    <group rotation={[0.18, -0.35, 0]} position={[0, -0.15, 0]}>
      {/* Base */}
      <mesh position={[0, -0.62, 0.55]}>
        <boxGeometry args={[2.5, 0.08, 1.6]} />
        <meshStandardMaterial color="#141B2E" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* Keyboard well */}
      <mesh position={[0, -0.575, 0.45]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.1, 0.9]} />
        <meshStandardMaterial color="#0B1022" metalness={0.2} roughness={0.8} />
      </mesh>
      {/* Lid */}
      <group position={[0, -0.6, -0.25]} rotation={[-0.22, 0, 0]}>
        <mesh position={[0, 0.82, -0.03]}>
          <boxGeometry args={[2.5, 1.62, 0.06]} />
          <meshStandardMaterial color="#101629" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.82, 0.002]}>
          <planeGeometry args={[2.36, 1.48]} />
          <meshBasicMaterial map={codeTexture} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function OrbitBadges({ quality }: { quality: SceneQuality }) {
  const group = useRef<Group>(null);
  const textures = useMemo(
    () => ORBIT_LABELS.map(({ label, accent }) => createLabelTexture(label, accent)),
    [],
  );
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);

  const radius = quality === "high" ? 2.35 : 2.05;

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.18;
  });

  return (
    <group ref={group} rotation={[0.12, 0, 0]}>
      {textures.map((tex, i) => {
        const angle = (i / textures.length) * Math.PI * 2;
        return (
          <sprite
            key={ORBIT_LABELS[i].label}
            position={[Math.cos(angle) * radius, Math.sin(angle * 2) * 0.35, Math.sin(angle) * radius]}
            scale={0.62}
          >
            <spriteMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
          </sprite>
        );
      })}
    </group>
  );
}

function Rings() {
  const outer = useRef<Mesh>(null);
  const inner = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (outer.current) outer.current.rotation.z += delta * 0.05;
    if (inner.current) inner.current.rotation.z -= delta * 0.08;
  });
  return (
    <group rotation={[Math.PI / 2.3, 0, 0]}>
      <mesh ref={outer}>
        <torusGeometry args={[2.35, 0.006, 8, 160]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.45} toneMapped={false} />
      </mesh>
      <mesh ref={inner}>
        <torusGeometry args={[1.75, 0.004, 8, 140]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.3} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Particles({ count }: { count: number }) {
  const ref = useRef<Group>(null);
  const geometry = useMemo(() => {
    const rand = seeded(42);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + rand() * 2.8;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.6;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(positions, 3));
    return g;
  }, [count]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.02;
  });

  return (
    <group ref={ref}>
      <points geometry={geometry}>
        <pointsMaterial color="#A5B4FC" size={0.025} sizeAttenuation transparent opacity={0.7} depthWrite={false} />
      </points>
    </group>
  );
}

/** Laptop, orbiting technology badges, rings and particles with an entrance scale-in. */
export function FloatingObjects({ quality = "high" }: { quality?: SceneQuality }) {
  const root = useRef<Group>(null);
  const progress = useRef(0);

  useFrame((state, delta) => {
    const g = root.current;
    if (!g) return;
    progress.current = Math.min(1, progress.current + delta * 0.9);
    const eased = 1 - Math.pow(1 - progress.current, 3);
    g.scale.setScalar(0.6 + eased * 0.4);
    g.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
  });

  return (
    <group ref={root} scale={0.6}>
      <Laptop />
      <OrbitBadges quality={quality} />
      <Rings />
      <Particles count={quality === "high" ? 700 : 250} />
    </group>
  );
}
