"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown, ChevronRight } from "lucide-react";
import styles from "./filters-widget.module.css";

export type FilterGroupOption = {
  value: string;
  labelKey?: string;
  label?: string;
};

export type FilterGroup = {
  id: string;
  titleKey: string;
  type: "checkbox";
  options?: FilterGroupOption[];
};

export type FiltersWidgetProps = {
  titleKey?: string;
  groups: FilterGroup[];
  defaultChecked?: Record<string, string[]>;
  defaultExpanded?: Record<string, boolean>;
  onCheckedChange?: (groupId: string, values: string[]) => void;
};

export function FiltersWidget({
  titleKey = "title",
  groups,
  defaultChecked = {},
  defaultExpanded,
  onCheckedChange,
}: FiltersWidgetProps) {
  const t = useTranslations("Filters");
  const [checked, setChecked] = useState<Record<string, string[]>>(defaultChecked);
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    if (defaultExpanded) return defaultExpanded;
    return Object.fromEntries(groups.map((g) => [g.id, true]));
  });

  const toggleGroup = useCallback((groupId: string) => {
    setExpanded((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  }, []);

  const handleCheck = useCallback(
    (groupId: string, value: string) => {
      const prev = checked[groupId] ?? [];
      const next = prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value];
      setChecked((c) => ({ ...c, [groupId]: next }));
      onCheckedChange?.(groupId, next);
    },
    [checked, onCheckedChange]
  );

  return (
    <aside className={styles.root} role="complementary" aria-label={t("ariaLabel")}>
      <h2 className={styles.title}>{t(titleKey)}</h2>
      {groups.map((group) => {
        const isExpanded = expanded[group.id] !== false;
        return (
          <div key={group.id} className={styles.group}>
            <button
              type="button"
              className={styles.groupHeader}
              onClick={() => toggleGroup(group.id)}
              aria-expanded={isExpanded}
              aria-controls={`filter-group-${group.id}`}
              id={`filter-group-label-${group.id}`}
            >
              <span className={styles.groupHeaderIcon} aria-hidden>
                {isExpanded ? (
                  <ChevronDown size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
              </span>
              <span className={styles.groupTitle}>{t(group.titleKey)}</span>
            </button>
            <div
              id={`filter-group-${group.id}`}
              role="region"
              aria-labelledby={`filter-group-label-${group.id}`}
              className={[styles.groupBody, !isExpanded && styles.groupBodyCollapsed]
                .filter(Boolean)
                .join(" ")}
            >
              <div className={styles.options} role="group">
                  {(group.options ?? []).map((opt) => {
                    const value = opt.value;
                    const label = opt.label ?? (opt.labelKey ? t(opt.labelKey) : value);
                    const isChecked = (checked[group.id] ?? []).includes(value);
                    return (
                      <label key={value} className={styles.option}>
                        <input
                          type="checkbox"
                          className={styles.checkbox}
                          checked={isChecked}
                          onChange={() => handleCheck(group.id, value)}
                        />
                        {label}
                      </label>
                    );
                  })}
                </div>
            </div>
          </div>
        );
      })}
    </aside>
  );
}
