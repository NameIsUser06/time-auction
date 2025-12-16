"use client";

import { useEffect, useRef, useState } from "react";

import DevilButton from "@/app/components/DevilButton";
import DevilTimer from "@/app/components/DevilTimer";
import DevilStatus from "@/app/components/DevilStatus";
import DigitalClock from "@/app/components/DigitalClock";
import HoldOverlay from "@/app/components/HoldOverlay";
import ScanlineOverlay from "@/app/components/ScanlineOverlay";
import { RoundPhase } from "@/app/types/Round";

const DECISION_TIME = 7;
const PLAYER_TIME = 300; // 5분

export default function Home() {
  const [round, setRound] = useState(1);
  const [phase, setPhase] = useState<RoundPhase>("READY");

  /** DECISION */
  const [decisionTime, setDecisionTime] = useState(DECISION_TIME);
  const holdingRef = useRef(false); // 🔥 핵심: effect 재실행 방지용

  /** PLAYER */
  const [isJoined, setIsJoined] = useState(false);
  const [playerMs, setPlayerMs] = useState(PLAYER_TIME * 1000); // ms 단위로 관리
  const [isHolding, setIsHolding] = useState(false);
  const isTimeRunning =
    phase === "ACTIVE" && isJoined && isHolding;

  // ACTIVE 타이머용 RAF
  const activeRafRef = useRef<number | null>(null);
  const activeLastTsRef = useRef<number | null>(null);

  /* =========================
     DECISION TIMER (7초)
     버튼과 완전히 분리
  ========================= */
  useEffect(() => {
    if (phase !== "DECISION") return;

    setDecisionTime(DECISION_TIME);
    setIsJoined(false);

    const timer = setInterval(() => {
      setDecisionTime((t) => {
        if (t <= 1) {
          clearInterval(timer);

          // ✅ 7초 종료 시점 스냅샷 판단
          setIsJoined(holdingRef.current);

          // 자동 ACTIVE 진입
          setPhase("ACTIVE");
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase]);

  /* =========================
     ACTIVE: 개인 시간 감소 (ms 단위, HOLD 중에만)
  ========================= */
  useEffect(() => {
    const shouldRun = phase === "ACTIVE" && isJoined && isHolding;
    if (!shouldRun) {
      if (activeRafRef.current) {
        cancelAnimationFrame(activeRafRef.current);
        activeRafRef.current = null;
      }
      activeLastTsRef.current = null;
      return;
    }

    const loop = (now: number) => {
      if (activeLastTsRef.current == null) {
        activeLastTsRef.current = now;
      }
      const delta = now - activeLastTsRef.current;
      activeLastTsRef.current = now;

      setPlayerMs((prev) => {
        if (prev <= 0) {
          // 이미 끝난 상태
          return 0;
        }
        const next = Math.max(prev - delta, 0);
        if (next <= 0) {
          setPhase("END");
        }
        return next;
      });

      activeRafRef.current = requestAnimationFrame(loop);
    };

    activeRafRef.current = requestAnimationFrame(loop);

    return () => {
      if (activeRafRef.current) {
        cancelAnimationFrame(activeRafRef.current);
        activeRafRef.current = null;
      }
      activeLastTsRef.current = null;
    };
  }, [phase, isJoined, isHolding]);

  /* =========================
     버튼 이벤트
  ========================= */
  const onHoldStart = () => {
    holdingRef.current = true;
    setIsHolding(true);
  };

  const onHoldEnd = () => {
    holdingRef.current = false;
    setIsHolding(false);
  };

  /* =========================
     READY → DECISION
  ========================= */
  const startRound = () => {
    setPlayerMs(PLAYER_TIME * 1000);
    setPhase("DECISION");
  };

  /* =========================
     화면용 타이머 선택
  ========================= */
  const playerSeconds = Math.floor(playerMs / 1000);

  const timerTotal =
    phase === "DECISION" ? DECISION_TIME : PLAYER_TIME;

  const timerRemaining =
    phase === "DECISION" ? decisionTime : playerSeconds;

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="w-[420px] h-[720px] flex flex-col items-center justify-between py-14">

        <DevilStatus round={round} phase={phase} />

        <ScanlineOverlay active={isHolding && phase === "ACTIVE"} />

        <DigitalClock
          baseMs={
            phase === "DECISION"
              ? decisionTime * 1000
              : playerMs
          }
          running={isTimeRunning}
        />



        <DevilTimer
          total={timerTotal}
          remaining={timerRemaining}
          dim={phase === "END" || (phase === "ACTIVE" && !isJoined)}
        />

        <DevilButton
          phase={phase}
          enabled={
            phase === "DECISION" || (phase === "ACTIVE" && isJoined)
          }
          onHoldStart={onHoldStart}
          onHoldEnd={onHoldEnd}
          isHolding={isHolding}
        />

        {phase === "READY" && (
          <button
            onClick={startRound}
            className="text-xs tracking-widest text-gray-500"
          >
            START ROUND →
          </button>
        )}

        <HoldOverlay active={isHolding && phase === "ACTIVE"} />

        {phase === "ACTIVE" && !isJoined && (
          <div className="text-xs tracking-widest text-gray-500">
            NOT JOINED – WAITING
          </div>
        )}

      </div>
    </main>
  );
}
