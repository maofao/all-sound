import type { TdHTMLAttributes, ThHTMLAttributes } from "react";
import styles from "./table.module.css";

export function TableCell(props: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={styles.cell} {...props} />;
}

export function TableHeadCell(props: ThHTMLAttributes<HTMLTableCellElement>) {
  return <th className={styles.headCell} {...props} />;
}
