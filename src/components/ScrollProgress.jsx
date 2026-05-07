import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Top-of-page progress bar. transform: scaleX — no layout cost.
export function ScrollProgress() {
  const p = useScrollProgress();
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <div
      className="scroll-progress"
      style={{ transform: `scaleX(${p})` }}
      aria-hidden="true"
    />
  );
}
