"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MathUtils, type Group } from "three";
import { createLabelTexture } from "./textures";
import type { SceneQuality } from "./FloatingObjects";
import { skillGroups } from "@/data/site";

/** Short labels so sprites stay legible; full names are listed in the cards beside the scene. */
const SHORT_LABELS: Record<string, string[]> = {
  professional: ["PHP", "SQL", "HTML", "CSS", "JS", "Git"],
  working: ["REST", "BS", "jQ", "TW", "Lara"],
  learning: ["React", "Next", "TS", "Node", "Py", "LLM", "RAG"],
};

const RINGS = [
  { radius: 1.2, tilt: [1.25, 0, 0.2], speed: 0.22 },
  { radius: 1.9, tilt: [1.1, 0, -0.35], speed: -0.14 },
  { radius: 2.6, tilt: [1.35, 0, 0.15], speed: 0.09 },
] as const;

function OrbitRing({
  radius,
  tilt,
  speed,
  accent,
  labels,
  labelScale,
}: {
  radius: number;
  tilt: readonly [number, number, number];
  speed: number;
  accent: string;
  labels: string[];
  labelScale: number;
}) {
  const spin = useRef<Group>(null);
  const textures = useMemo(() => labels.map((l) => createLabelTexture(l, accent)), [labels, accent]);
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);

  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.z += delta * speed;
  });

  return (
    <group rotation={[tilt[0], tilt[1], tilt[2]]}>
      <mesh>
        <torusGeometry args={[radius, 0.006, 8, 160]} />
        <meshBasicMaterial color={accent} transparent opacity={0.45} toneMapped={false} />
      </mesh>
      <group ref={spin}>
        {textures.map((tex, i) => {
          const angle = (i / textures.length) * Math.PI * 2;
          return (
            <sprite
              key={labels[i]}
              position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}
              scale={labelScale}
            >
              <spriteMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
            </sprite>
          );
        })}
      </group>
    </group>
  );
}

function Core() {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const s = 1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.05;
    ref.current.scale.setScalar(s);
  });
  return (
    <group ref={ref}>
      <mesh>
        <icosahedronGeometry args={[0.42, 2]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#3B82F6"
          emissiveIntensity={0.9}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>
      <mesh scale={1.45}>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.08} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame(({ pointer }) => {
    const g = ref.current;
    if (!g) return;
    g.rotation.y = MathUtils.lerp(g.rotation.y, pointer.x * 0.25, 0.05);
    g.rotation.x = MathUtils.lerp(g.rotation.x, -pointer.y * 0.15, 0.05);
  });
  return <group ref={ref}>{children}</group>;
}

/** Three tilted orbits — one per skill group — around a glowing core. */
export default function TechnologyOrbit({ quality = "high" }: { quality?: SceneQuality }) {
  const labelScale = quality === "high" ? 0.5 : 0.42;

  return (
    <Canvas
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0.3, 6.4], fov: 42 }}
      gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 4]} intensity={40} color="#8B5CF6" />
      <pointLight position={[-4, -1, 3]} intensity={25} color="#22D3EE" />
      <directionalLight position={[0, 5, 5]} intensity={0.6} />
      <Parallax>
        <Core />
        {skillGroups.map((group, i) => (
          <OrbitRing
            key={group.key}
            radius={RINGS[i].radius}
            tilt={RINGS[i].tilt}
            speed={RINGS[i].speed}
            accent={group.accent}
            labels={SHORT_LABELS[group.key] ?? group.skills}
            labelScale={labelScale}
          />
        ))}
      </Parallax>
    </Canvas>
  );
}
