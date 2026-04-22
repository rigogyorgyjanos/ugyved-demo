import { type Theme } from "./themes";

export const applyTheme = (theme: Theme) => {
    console.log("APPLY START", theme);
    const root = document.documentElement;

    root.style.setProperty("--color-primary", theme.colors.primary);
    root.style.setProperty("--color-secondary", theme.colors.secondary);
    root.style.setProperty("--color-bg", theme.colors.bg);
    root.style.setProperty("--color-text", theme.colors.text);
    root.style.setProperty("--color-border", theme.colors.border);
    root.style.setProperty("--color-accent", theme.colors.accent);

    localStorage.setItem("theme", theme.name);
};