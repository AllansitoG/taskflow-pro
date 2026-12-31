export type MedalType = 'gold' | 'silver' | 'bronze' | 'none';

export interface RankingEntry {
  id: string;
  name: string;
  completedTasks: number;
  points: number;
  medal: MedalType;
  streakDays: number;
}
