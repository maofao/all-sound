"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { SearchBar } from "@/shared/ui/molecules/search-bar";

export function SearchBarWidget() {
  const t = useTranslations("SearchBar");
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = useCallback(() => {
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  }, [query, router]);

  return (
    <SearchBar
      value={query}
      onChange={setQuery}
      onSubmit={handleSubmit}
      placeholder={t("placeholder")}
      clearLabel={t("clearLabel")}
      aria-label={t("ariaLabel")}
    />
  );
}
