export type RoundPhase =
  | "READY"     // 라운드 시작 전
  | "DECISION"  // 참가 선택 (7초)
  | "ACTIVE"    // HOLD 진행
  | "END";      // 종료 / 결과
