import type { LeaderboardEntry } from "@/entities/leaderboard";
import { mockLeaderboard } from "@/shared/mocks";

export function getLeaderboard(): LeaderboardEntry[] {
  return [...mockLeaderboard];
}
