import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState("#home");

    const links = [
        { name: "Kezdőlap", href: "#home" },
        { name: "Szakterületek", href: "#areas" },
        { name: "Rólunk", href: "#about" },
        { name: "Vélemények", href: "#testimonials" },
        { name: "Kapcsolat", href: "#contact" },
    ];

    // 🔥 aktív szekció figyelése
    useEffect(() => {
        const handleScroll = () => {
            const sections = links.map(l => document.querySelector(l.href) as HTMLElement | null);

            sections.forEach((section) => {
                if (!section) return;

                const top = section.offsetTop - 120;
                const bottom = top + section.offsetHeight;
                const scroll = window.scrollY;

                if (scroll >= top && scroll < bottom) {
                    setActive(`#${section.id}`);
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav className="sticky top-0 z-50 backdrop-blur-md bg-bg border-b border-[color:var(--color-border)]">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

                    {/* LOGO */}
                    <div className="flex flex-col leading-tight">
                        <span className="font-semibold text-lg tracking-wide text-[color:var(--color-text)]">
                            Dr. Kovács
                        </span>
                        <span className="text-xs text-[color:var(--color-secondary)] tracking-widest uppercase">
                            ügyvédi iroda
                        </span>
                    </div>

                    {/* DESKTOP NAV */}
                    <div className="hidden md:flex items-center gap-8">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`relative text-sm transition group
                                ${active === link.href
                                        ? "text-[color:var(--color-primary)]"
                                        : "text-[color:var(--color-text)] hover:text-[color:var(--color-secondary)]"
                                    }`}
                            >
                                {link.name}

                                {/* underline */}
                                <span
                                    className={`absolute left-0 -bottom-1 h-[1px] bg-[color:var(--color-accent)] transition-all duration-300
                                    ${active === link.href ? "w-full" : "w-0 group-hover:w-full"}`}
                                />
                            </a>
                        ))}
                    </div>

                    {/* CTA */}
                    <button className="hidden md:block   px-4 py-2 text-sm rounded-md bg-primary text-white hover:border-[color:var(--color-accent)] hover:text-[color:var(--color-accent)] transition cursor-pointer">
                        Időpont
                    </button>

                    {/* HAMBURGER */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden z-50 text-white"
                    >
                        {isOpen ? (
                            <FiX className="w-7 h-7 transition-transform duration-300 rotate-90" />
                        ) : (
                            <FiMenu className="w-7 h-7 transition-transform duration-300" />
                        )}
                    </button>
                </div>
            </nav>

            {/* 📱 MOBILE MENU */}
            <div
                className={`fixed inset-0 z-40 bg-black/95 flex flex-col items-center justify-center gap-10 text-xl transition-all duration-500
                ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
            >
                {links.map((link, i) => (
                    <a
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`transition-all duration-500
                        ${active === link.href
                                ? "text-[color:var(--color-accent)] scale-110"
                                : "text-white/70 hover:text-white"
                            }`}
                        style={{
                            transitionDelay: `${i * 80}ms`
                        }}
                    >
                        {link.name}
                    </a>
                ))}

                <button className="mt-10 border px-6 py-3 rounded-md text-white border-white/30 hover:border-[color:var(--color-accent)] hover:text-[color:var(--color-accent)] transition">
                    Időpont
                </button>
            </div>
        </>
    );
};

export default Navbar;