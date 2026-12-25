export const THEME_KEY = "kylver.theme";
export type Theme = "light" | "dark";

/**
 * Runs in the page head before anything is drawn, so the saved theme never flashes in late. With no
 * saved choice it follows the device. It has to be self-contained: it's sent as text.
 */
export const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}if(t!=="dark"&&t!=="light"){t=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t})()`;

const listeners = new Set<() => void>();

export function subscribeToTheme(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/** Applies the theme now and remembers it. A browser that refuses storage still gets the theme for this visit. */
export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Nothing to do: the choice just won't outlast the visit.
  }
  listeners.forEach((listener) => listener());
}
