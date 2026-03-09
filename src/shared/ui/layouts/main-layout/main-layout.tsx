import type { ReactNode } from "react";
import type { LayoutSection, MainLayoutConfig } from "./types";
import styles from "./main-layout.module.css";

export type MainLayoutSlots = Record<string, ReactNode>;

export type MainLayoutProps = {
  config: MainLayoutConfig;
  slots: MainLayoutSlots;
};

function getSlot(slots: MainLayoutSlots, widgetId: string): ReactNode {
  const node = slots[widgetId];
  if (node != null) return node;
  return <span className={styles.missing}>[{widgetId}]</span>;
}

export function MainLayout({ config, slots }: MainLayoutProps) {
  return (
    <main className={styles.root}>
      {config.sections.map((section, i) => (
        <SectionBlock key={i} section={section} slots={slots} getSlot={getSlot} />
      ))}
    </main>
  );
}

function SectionBlock({
  section,
  slots,
  getSlot,
}: {
  section: LayoutSection;
  slots: MainLayoutSlots;
  getSlot: (id: string) => ReactNode;
}) {
  if (section.type === "single") {
    return (
      <section className={styles.section}>
        <div className={styles.single}>{getSlot(slots, section.widget)}</div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.row}>
        {section.columns.map((col, j) => (
          <div
            key={j}
            className={styles.column}
            style={{ flex: col.span ?? 1 }}
          >
            {getSlot(slots, col.widget)}
          </div>
        ))}
      </div>
    </section>
  );
}
