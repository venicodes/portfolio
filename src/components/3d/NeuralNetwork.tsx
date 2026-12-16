"use client";

import { useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { BufferGeometry, Float32BufferAttribute, MathUtils, type Group, type Mesh } from "three";
import type { SceneQuality } from "./FloatingObjects";

const LAYER_COLORS = ["#8B5CF6", "#3B82F6", "#22D3EE", "#3B82F6", "#A78BFA"];

type NodePoint = { position: [number, number, number]; layer: number; color: string };

/** Deterministic pseudo-random so server/client and re-renders stay stable. */
function seeded(n: number) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function buildNetwork(layerSizes: number[]) {
  const nodes: NodePoint[] = [];
  const layers: number[][] = [];
  const spacingX = 1.15;
  const startX = -((layerSizes.length - 1) * spacingX) / 2;

  layerSizes.forEach((size, li) => {
    const ids: number[] = [];
    const spacingY = 0.62;
    const startY = -((size - 1) * spacingY) / 2;
    for (let i = 0; i < size; i++) {
      const z = (seeded(li * 31 + i * 7) - 0.5) * 0.9;
      ids.push(nodes.length);
      nodes.push({
        position: [startX + li * spacingX, startY + i * spacingY, z],
        layer: li,
        color: LAYER_COLORS[li % LAYER_COLORS.length],
      });
    }
    layers.push(ids);
  });

  const edges: [number, number][] = [];
  for (let li = 0; li < layers.length - 1; li++) {
    for (const a of layers[li]) {
      for (const b of layers[li + 1]) {
        if (seeded(a * 13 + b * 17) > 0.35) edges.push([a, b]);
      }
    }
  }
  return { nodes, edges };
}

/** Built once at module load: the layouts are static, so nothing to memoise. */
const NETWORK_HIGH = buildNetwork([4, 6, 7, 6, 3]);
const NETWORK_LOW = buildNetwork([3, 5, 5, 3]);

function Node({ node, index }: { node: NodePoint; index: number }) {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    // A wave travels left → right through the layers.
    const wave = Math.sin(state.clock.elapsedTime * 2 - node.layer * 0.9 + index * 0.05);
    ref.current.scale.setScalar(1 + Math.max(0, wave) * 0.45);
  });
  return (
    <group position={node.position}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={0.9}
          metalness={0.3}
          roughness={0.3}
        />
      </mesh>
      <mesh scale={2.4}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial color={node.color} transparent opacity={0.12} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Connections({ nodes, edges }: { nodes: NodePoint[]; edges: [number, number][] }) {
  const geometry = useMemo(() => {
    const g = new BufferGeometry();
    const positions: number[] = [];
    for (const [a, b] of edges) positions.push(...nodes[a].position, ...nodes[b].position);
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return g;
  }, [nodes, edges]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color="#6D7FD8" transparent opacity={0.28} toneMapped={false} />
    </lineSegments>
  );
}

/** Small glowing "signals" that travel along a subset of edges. */
function Signals({ nodes, edges, count }: { nodes: NodePoint[]; edges: [number, number][]; count: number }) {
  const refs = useRef<(Mesh | null)[]>([]);
  const picks = useMemo(
    () =>
      Array.from({ length: Math.min(count, edges.length) }, (_, i) => ({
        edge: edges[Math.floor(seeded(i * 97 + 3) * edges.length)],
        offset: seeded(i * 53 + 1),
        speed: 0.35 + seeded(i * 11) * 0.4,
      })),
    [edges, count],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    picks.forEach((p, i) => {
      const m = refs.current[i];
      if (!m) return;
      const k = (t * p.speed + p.offset) % 1;
      const a = nodes[p.edge[0]].position;
      const b = nodes[p.edge[1]].position;
      m.position.set(MathUtils.lerp(a[0], b[0], k), MathUtils.lerp(a[1], b[1], k), MathUtils.lerp(a[2], b[2], k));
    });
  });

  return (
    <>
      {picks.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#22D3EE" toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}

function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame(({ pointer, clock }) => {
    const g = ref.current;
    if (!g) return;
    const idle = Math.sin(clock.elapsedTime * 0.25) * 0.18;
    g.rotation.y = MathUtils.lerp(g.rotation.y, idle + pointer.x * 0.3, 0.05);
    g.rotation.x = MathUtils.lerp(g.rotation.x, -pointer.y * 0.15, 0.05);
  });
  return <group ref={ref}>{children}</group>;
}

/** A stylised layered neural network with signals flowing between layers. */
export default function NeuralNetwork({ quality = "high" }: { quality?: SceneQuality }) {
  const { nodes, edges } = quality === "high" ? NETWORK_HIGH : NETWORK_LOW;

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
        <Connections nodes={nodes} edges={edges} />
        {nodes.map((n, i) => (
          <Node key={i} node={n} index={i} />
        ))}
        <Signals nodes={nodes} edges={edges} count={quality === "high" ? 18 : 8} />
      </Parallax>
    </Canvas>
  );
}
