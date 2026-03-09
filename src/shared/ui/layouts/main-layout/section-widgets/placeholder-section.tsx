import styles from "./placeholder-section.module.css";

export type PlaceholderSectionProps = {
  label?: string;
};

export function PlaceholderSection({ label = "Section" }: PlaceholderSectionProps) {
  return (
    <div className={styles.root}>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
