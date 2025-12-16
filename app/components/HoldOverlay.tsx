type Props = {
  active: boolean;
};

export default function HoldOverlay({ active }: Props) {
  if (!active) return null;

  return (
    <div
      className="
        pointer-events-none
        fixed inset-0
        bg-red-900/5
        backdrop-blur-[1px]
        animate-pulse
      "
    />
  );
}
