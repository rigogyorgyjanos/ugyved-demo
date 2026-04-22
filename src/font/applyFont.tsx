import { type Font } from "./fonts";

export const applyFont = (font: Font) => {
    console.log("APPLY FONT START", font);
    const root = document.documentElement;

    root.style.setProperty("--font-family", font.value);

    localStorage.setItem("font", font.name);
};