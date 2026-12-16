"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MathUtils, type Group } from "three";
import { FloatingObjects, type SceneQuality } from "./FloatingObjects";

/** Tilts its children gently toward the pointer. */
function Parallax({ children }: { children: React.ReactNode }) {
  const group = useRef<Group>(null);
  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y = MathUtils.lerp(g.rotation.y, state.pointer.x * 0.25, 0.05);
    g.rotation.x = MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.15, 0.05);
  });
  return <group ref={group}>{children}</group>;
}

export default function HeroScene({ quality = "high" }: { quality?: SceneQuality }) {
  return (
    <Canvas
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0.4, 6.2], fov: 42 }}
      gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 4]} intensity={40} color="#8B5CF6" />
      <pointLight position={[-4, -1, 3]} intensity={25} color="#22D3EE" />
      <directionalLight position={[0, 5, 5]} intensity={0.6} />
      <Parallax>
        <FloatingObjects quality={quality} />
      </Parallax>
    </Canvas>
  );
}
