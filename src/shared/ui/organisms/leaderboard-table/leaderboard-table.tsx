"use client";

import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import type { LeaderboardEntry } from "@/entities/leaderboard";
import { TableCell, TableHeadCell } from "@/shared/ui/atoms/table";
import { leaderboardColumns } from "./columns";
import styles from "./leaderboard-table.module.css";

export type LeaderboardTableProps = {
  data: LeaderboardEntry[];
};

export function LeaderboardTable({ data }: LeaderboardTableProps) {
  const table = useReactTable({
    data,
    columns: leaderboardColumns,
    getCoreRowModel: getCoreRowModel(),
  });

  const headerGroups = table.getHeaderGroups();
  const rows = table.getRowModel().rows;

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          {headerGroups.map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHeadCell key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </TableHeadCell>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className={styles.row}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )}
                </TableCell>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
