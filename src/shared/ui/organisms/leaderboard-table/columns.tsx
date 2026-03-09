import { createColumnHelper } from "@tanstack/react-table";
import type { LeaderboardEntry } from "@/entities/leaderboard";

const columnHelper = createColumnHelper<LeaderboardEntry>();

export const leaderboardColumns = [
  columnHelper.accessor("rank", {
    header: "#",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("name", {
    header: "Name",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("score", {
    header: "Score",
    cell: (info) => info.getValue().toLocaleString(),
  }),
];
