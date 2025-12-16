type Props = {
  active: boolean;
};

export default function ScanlineOverlay({ active }: Props) {
  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div
        className="
          absolute inset-x-0 h-1
          bg-red-400/20
          animate-[scanline_1.2s_linear_infinite]
        "
      />
    </div>
  );
}
