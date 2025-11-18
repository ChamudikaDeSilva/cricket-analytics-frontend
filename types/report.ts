export interface BowlerTypeStats {
  sr: number;
  wicket_rate: number;
}

export interface PlayerReport {
  batter: string;
  summary: {
    balls: number;
    runs: number;
    sr: number;
    dismissal_counts: Record<string, number>;
  };
  by_type: Record<string, BowlerTypeStats>;
  danger_overs: {
    over: number;
    wicket_rate: number;
  }[];
}
