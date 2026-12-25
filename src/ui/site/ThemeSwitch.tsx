"use client";

import { useSyncExternalStore } from "react";

import styles from "./Site.module.css";
import { currentTheme, setTheme, subscribeToTheme } from "./theme";

/** Light or dark. The choice is saved on this device. */
export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribeToTheme, currentTheme, () => "light" as const);
  const dark = theme === "dark";
  return (
    <button type="button" className={styles.theme} aria-pressed={dark} onClick={() => setTheme(dark ? "light" : "dark")}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
      </svg>
      Dark
    </button>
  );
}
