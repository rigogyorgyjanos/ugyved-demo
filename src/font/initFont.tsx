import { fonts } from "./fonts";
import { applyFont } from "./applyFont";

export const initFont = () => {
    console.log("INIT FONT START");
    const saved = localStorage.getItem("font");
    const font = fonts.find(f => f.name === saved) || fonts[0];

    applyFont(font);
};