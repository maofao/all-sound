import type { FormHTMLAttributes, InputHTMLAttributes } from "react";
import { Search, X } from "lucide-react";
import styles from "./search-bar.module.css";

export type SearchBarProps = Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit"> & {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  clearLabel?: string;
  inputProps?: Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type" | "aria-label">;
  "aria-label"?: string;
};

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = "Search…",
  clearLabel = "Clear",
  inputProps,
  "aria-label": ariaLabel = "Search",
  className,
  ...formProps
}: SearchBarProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(value.trim());
  };

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault();
    onChange("");
  };

  return (
    <form
      role="search"
      className={[styles.wrapper, className].filter(Boolean).join(" ")}
      onSubmit={handleSubmit}
      {...formProps}
    >
      <Search className={styles.icon} size={18} aria-hidden />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoComplete="off"
        className={styles.input}
        {...inputProps}
      />
      {value ? (
        <button
          type="button"
          className={styles.clear}
          onClick={handleClear}
          aria-label={clearLabel}
        >
          <X size={16} aria-hidden />
        </button>
      ) : null}
    </form>
  );
}
