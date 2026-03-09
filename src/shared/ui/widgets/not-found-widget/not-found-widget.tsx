"use client";

import { useRef, useCallback } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Sp1200Panel } from "@/shared/ui/organisms/sp-1200-panel";
import styles from "./not-found-widget.module.css";

const PAD_SOUND_ROUTES: (string | undefined)[] = [
  "/sounds/404-pad-1.mp3",
  "/sounds/404-pad-2.mp3",
  "/sounds/404-pad-3.mp3",
  "/sounds/404-pad-4.mp3",
];

export function NotFoundWidget() {
  const t = useTranslations("NotFoundPage");
  const audioRefs = useRef<(HTMLAudioElement | null)[]>([]);

  const handlePadPress = useCallback((index: number) => {
    const src = PAD_SOUND_ROUTES[index];
    if (!src) return;
    const audio = audioRefs.current[index] ?? new Audio(src);
    audioRefs.current[index] = audio;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }, []);

  const displayLines = [t("displayLine1"), t("displayLine2")];

  return (
    <div className={styles.wrapper}>
      <Sp1200Panel displayLines={displayLines} onPadPress={handlePadPress} />
      <Link href="/" className={styles.backLink}>
        {t("backHome")}
      </Link>
    </div>
  );
}
