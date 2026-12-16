"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { SceneFallback } from "./SceneFallback";

const FALLBACK_LABELS = ["LLM", "RAG", "Vectors", "Agents", "Flows"];

const NeuralNetwork = dynamic(() => import("./NeuralNetwork"), {
  ssr: false,
  loading: () => <SceneFallback labels={FALLBACK_LABELS} />,
});

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

type Capability = "pending" | "fallback" | "high" | "low";

let cachedWebGL: boolean | null = null;

function subscribe(onChange: () => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = window.matchMedia("(max-width: 767px)");
  motion.addEventListener("change", onChange);
  narrow.addEventListener("change", onChange);
  return () => {
    motion.removeEventListener("change", onChange);
    narrow.removeEventListener("change", onChange);
  };
}

function getSnapshot(): Capability {
  if (cachedWebGL === null) cachedWebGL = hasWebGL();
  if (!cachedWebGL) return "fallback";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "fallback";
  return window.matchMedia("(max-width: 767px)").matches ? "low" : "high";
}

const getServerSnapshot = (): Capability => "pending";

/**
 * Loads the neural-network scene only on capable clients. Falls back to a static
 * illustration without WebGL or when the user prefers reduced motion.
 */
export function NeuralNetworkLoader() {
  const capability = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (capability === "pending" || capability === "fallback") return <SceneFallback labels={FALLBACK_LABELS} />;
  return (
    <div aria-hidden="true" className="h-full w-full">
      <NeuralNetwork quality={capability} />
    </div>
  );
}
