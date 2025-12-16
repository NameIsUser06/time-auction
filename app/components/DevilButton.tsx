"use client";

import { RoundPhase } from "@/app/types/Round";

type Props = {
  phase: RoundPhase;
  enabled: boolean;
  onHoldStart: () => void;
  onHoldEnd: () => void;
  isHolding: boolean;
};

export default function DevilButton({
  phase,
  enabled,
  onHoldStart,
  onHoldEnd,
  isHolding,
}: Props) {
  return (
    <button
      disabled={!enabled}
      onMouseDown={onHoldStart}
      onMouseUp={onHoldEnd}
      onMouseLeave={onHoldEnd}
      onTouchStart={onHoldStart}
      onTouchEnd={onHoldEnd}
      className={`
        relative
        w-56 h-56
        rounded-full
        transition-all duration-150
        bg-gradient-to-br from-[#1a0000] to-[#000]
        border
        ${
          isHolding
            ? "border-red-400 shadow-[0_0_120px_rgba(255,50,50,0.8)] scale-95"
            : "border-red-800/40 shadow-[0_0_70px_rgba(255,0,0,0.35)]"
        }
        ${enabled ? "" : "opacity-20 cursor-not-allowed"}
      `}
    >
      <div
        className={`
          absolute inset-4 rounded-full border
          ${
            isHolding
              ? "border-red-400 animate-pulse"
              : "border-red-700/40"
          }
        `}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`
            text-xl tracking-[0.35em]
            ${isHolding ? "text-red-300" : "text-red-500"}
          `}
        >
          HOLD
        </span>
      </div>
    </button>
  );
}
