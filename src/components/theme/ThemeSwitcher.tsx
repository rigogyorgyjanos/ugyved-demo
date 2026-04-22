import { useState } from "react";
import { themes } from "../../theme/themes";
import { applyTheme } from "../../theme/applyTheme";

import { fonts } from "../../font/fonts";
import { applyFont } from "../../font/applyFont";

const ThemeSwitcher = () => {
    const [open, setOpen] = useState(false);
    const [activeTheme, setActiveTheme] = useState(
        localStorage.getItem("theme")
    );

    const [activeFont, setActiveFont] = useState(
        localStorage.getItem("font")
    );

    return (
        <>
            {/* FLOATING TRIGGER (félgömb) */}
            <button
                onClick={() => setOpen(true)}
                className="fixed right-0 top-1/2 -translate-y-1/2 z-50
                           w-14 h-28 rounded-l-full
                           bg-[color:var(--color-bg)]
                           border border-[color:var(--color-border)]
                           shadow-sm
                           flex items-center justify-center
                           hover:border-[color:var(--color-accent)]
                           transition cursor-pointer"

            >

                {/* kis indikátor */}
                <div className="w-2 h-2 rounded-full bg-[color:var(--color-accent)]" />
                <span className="text-2xl">⚙️</span>

            </button>

            {/* MODAL */}
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">

                    {/* backdrop */}
                    <div
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={() => setOpen(false)}
                    />

                    {/* modal content */}
                    <div className="relative w-full max-w-md p-8 rounded-2xl
                                    bg-[color:var(--color-bg)]
                                    border border-[color:var(--color-border)]
                                    shadow-xl">

                        <h3 className="text-lg font-semibold mb-6 text-center">
                            Demo Theme Switcher
                        </h3>
                        <h3 className="my-3 font-semibold">Theme</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {themes.map((theme) => (
                                <button
                                    key={theme.name}
                                    onClick={() => {
                                        applyTheme(theme);
                                        setActiveTheme(theme.name);
                                        setOpen(false);
                                    }}
                                    className={`p-4 rounded-xl border transition text-sm text-left cursor-pointer
                                                ${activeTheme === theme.name
                                            ? "border-[color:var(--color-accent)] ring-2 ring-[color:var(--color-accent)]"
                                            : "border-[color:var(--color-border)] hover:border-[color:var(--color-accent)]"
                                        }
                                                `}
                                >
                                    {theme.name}
                                </button>
                            ))}
                        </div>
                        {/* FONTS */}
                        <h3 className="my-3 font-semibold">Fonts</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {fonts.map((font) => (
                                <button
                                    key={font.name}
                                    onClick={() => { applyFont(font); setOpen(false); setActiveFont(font.name); }}
                                    className={`p-4 rounded-xl border transition text-sm text-left cursor-pointer
                                                ${activeFont === font.name
                                                    ? "border-[color:var(--color-accent)] ring-2 ring-[color:var(--color-accent)]"
                                                    : "border-[color:var(--color-border)] hover:border-[color:var(--color-accent)]"
                                                }
                                                `}
                                    style={{ fontFamily: font.value }} // 👈 preview
                                >
                                    {font.name}
                                </button>
                            ))}
                        </div>

                        {/* close */}
                        <button
                            onClick={() => setOpen(false)}
                            className="absolute top-3 right-4 text-sm text-[color:var(--color-secondary)] hover:text-[color:var(--color-text)]"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default ThemeSwitcher;