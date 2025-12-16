import { RoundPhase } from "@/app/types/Round";

type Props = {
  round: number;
  phase: RoundPhase;
};

const PHASE_LABEL: Record<RoundPhase, string> = {
  READY: "ROUND READY",
  DECISION: "DECISION PHASE",
  ACTIVE: "HOLD THE TIME",
  END: "ROUND END",
};

export default function DevilStatus({ round, phase }: Props) {
  return (
    <div className="text-center tracking-widest transition-opacity duration-500">
      <div className="text-[10px] text-gray-500 mb-1">
        ROUND {round}
      </div>

      <div className="text-lg font-semibold text-gray-200">
        {PHASE_LABEL[phase]}
      </div>

      <div className="mt-3 w-40 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent" />
    </div>
  );
}
