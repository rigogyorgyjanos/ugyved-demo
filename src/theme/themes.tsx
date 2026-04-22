export type Theme = {
    name: string;
    colors: {
        primary: string;
        secondary: string;
        bg: string;
        text: string;
        border: string;
        accent: string;
    };
};
export const themes: Theme[] = [
    {
        name: "classic",
        colors: {
            primary: "#1e3a8a",
            secondary: "#64748b",
            bg: "#f8fafc",
            text: "#0f172a",
            border: "#e2e8f0",
            accent: "#c29d5f",
        },
    },

    {
        name: "modern",
        colors: {
            primary: "#2563eb",
            secondary: "#7c3aed",
            bg: "#ffffff",
            text: "#111827",
            border: "#e5e7eb",
            accent: "#06b6d4",
        },
    },
    {
        name: "earthy",
        colors: {
            primary: "#3f3f46",       // mély szürke-barna
            secondary: "#78716c",     // warm gray
            bg: "#f5f5f4",            // tört fehér
            text: "#1c1917",
            border: "#e7e5e4",
            accent: "#a16207",        // arany-barna
        },
    },
    {
        name: "forest",
        colors: {
            primary: "#14532d",       // sötét zöld
            secondary: "#4b5563",
            bg: "#f0fdf4",            // nagyon halvány zöld
            text: "#052e16",
            border: "#d1fae5",
            accent: "#16a34a",        // élő zöld
        },
    },
    {
        name: "minimal",
        colors: {
            primary: "#171717",       // majdnem fekete
            secondary: "#737373",
            bg: "#fafafa",
            text: "#0a0a0a",
            border: "#e5e5e5",
            accent: "#525252",        // visszafogott accent
        },
    },
    {
        name: "crimson",
        colors: {
            primary: "#7f1d1d",       // mély vörös
            secondary: "#7c2d12",     // barnás vörös
            bg: "#fef2f2",            // halvány rózsás háttér
            text: "#1f2937",
            border: "#fee2e2",
            accent: "#dc2626",        // élénk, de nem neon piros
        },
    },
    {
        name: "sunset",
        colors: {
            primary: "#9a3412",       // mély narancs
            secondary: "#c2410c",
            bg: "#fff7ed",            // nagyon világos narancs
            text: "#1c1917",
            border: "#fed7aa",
            accent: "#f97316",        // tiszta narancs
        },
    },
    {
        name: "royal",
        colors: {
            primary: "#312e81",       // mély indigó
            secondary: "#4338ca",
            bg: "#f5f3ff",
            text: "#1e1b4b",
            border: "#ddd6fe",
            accent: "#6366f1",        // elegáns lila-kék
        },
    },

];