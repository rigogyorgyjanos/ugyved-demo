import { themes } from "./themes";
import { applyTheme } from "./applyTheme";

export const initTheme = () => {
    console.log("INIT THEME START");
    const saved = localStorage.getItem("theme");
    const theme = themes.find(t => t.name === saved) || themes[0];

    applyTheme(theme);
};