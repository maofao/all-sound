export type MockLeaderboardEntry = {
  rank: number;
  name: string;
  score: number;
};

export const mockLeaderboard: MockLeaderboardEntry[] = [
  { rank: 1, name: "Artist One", score: 9840 },
  { rank: 2, name: "Artist Two", score: 7620 },
  { rank: 3, name: "Artist Three", score: 6510 },
  { rank: 4, name: "Artist Four", score: 5200 },
  { rank: 5, name: "Artist Five", score: 4890 },
];
