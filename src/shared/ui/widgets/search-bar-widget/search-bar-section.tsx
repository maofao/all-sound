"use client";

import { SearchBarWidget } from "./search-bar-widget";
import styles from "./search-bar-section.module.css";

export function SearchBarSection() {
  return (
    <div className={styles.wrapper}>
      <SearchBarWidget />
    </div>
  );
}
