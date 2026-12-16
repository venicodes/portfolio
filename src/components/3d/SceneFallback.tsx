type SceneFallbackProps = {
  /** Short labels shown as static "orbiting" chips. */
  labels?: string[];
  className?: string;
};

/**
 * Static, CSS-only stand-in for a 3D scene. Used while the WebGL bundle loads,
 * when WebGL is unavailable, or when the visitor prefers reduced motion.
 */
export function SceneFallback({ labels = ["PHP", "React", "TS", "Python", "AI"], className = "" }: SceneFallbackProps) {
  return (
    <div aria-hidden="true" className={`relative grid h-full w-full place-items-center ${className}`}>
      <div className="absolute aspect-square w-[78%] max-w-[480px] rounded-full border border-violet/20" />
      <div className="absolute aspect-square w-[56%] max-w-[340px] rounded-full border border-cyan/15" />
      <div className="absolute aspect-square w-[40%] max-w-[240px] rounded-full bg-violet/20 blur-3xl" />

      {/* Minimal laptop silhouette */}
      <div className="relative w-[46%] max-w-[260px]">
        <div className="glass glow-border aspect-[16/10] rounded-t-xl p-3">
          <div className="space-y-1.5 font-mono text-[10px] leading-none">
            <div className="h-1.5 w-2/3 rounded bg-violet/60" />
            <div className="h-1.5 w-1/2 rounded bg-cyan/50" />
            <div className="h-1.5 w-3/4 rounded bg-blue/50" />
            <div className="h-1.5 w-1/3 rounded bg-muted/40" />
            <div className="h-1.5 w-3/5 rounded bg-violet/40" />
          </div>
        </div>
        <div className="mx-[-8%] h-2.5 rounded-b-lg bg-card ring-1 ring-line" />
      </div>

      {labels.map((label, i) => {
        const angle = (i / labels.length) * Math.PI * 2 - Math.PI / 2;
        const x = 50 + Math.cos(angle) * 38;
        const y = 50 + Math.sin(angle) * 38;
        return (
          <span
            key={label}
            className="glass absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1 font-mono text-xs text-text/80"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}
