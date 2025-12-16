type Props = {
  total: number;
  remaining: number;
  dim?: boolean;
};

export default function DevilTimer({ total, remaining, dim }: Props) {
  const percent = total > 0 ? remaining / total : 0;
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percent);

  return (
    <div
      className={`
        relative w-64 h-64
        transition-opacity duration-500
        ${dim ? "opacity-30" : "opacity-100"}
      `}
    >
      <svg className="w-full h-full rotate-[-90deg]">
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          stroke="#2a2a2f"
          strokeWidth="10"
          fill="none"
        />
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          stroke="url(#devilGrad)"
          strokeWidth="10"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="devilGrad">
            <stop offset="0%" stopColor="#ff3b3b" />
            <stop offset="100%" stopColor="#5a0000" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
