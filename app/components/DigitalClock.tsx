"use client";

type Props = {
  baseMs: number; // ms 단위 남은 시간
  running: boolean; // ACTIVE + JOINED + HOLD
};

export default function DigitalClock({ baseMs, running }: Props) {
  const safeMs = Math.max(baseMs, 0);
  const minutes = Math.floor(safeMs / 60000);
  const seconds = Math.floor((safeMs % 60000) / 1000);
  const msTenths = Math.floor((safeMs % 1000) / 100); // 0 ~ 9

  return (
    <div className="relative mt-6 select-none">
      <div
        className={`
          font-mono
          text-5xl
          tracking-widest
          ${
            running
              ? "text-red-300 clock-glow"
              : "text-gray-400"
          }
        `}
      >
        {String(minutes).padStart(2, "0")}
        :
        {String(seconds).padStart(2, "0")}
        <span className="text-3xl opacity-80">
          .{String(msTenths)}
        </span>
      </div>
    </div>
  );
}
