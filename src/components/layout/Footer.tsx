const Footer = () => {
    return (
        <footer className="bg-[color:var(--color-bg)] text-[color:var(--color-text)] border-t border-[color:var(--color-border)]">

            <div className="max-w-6xl mx-auto px-6 py-20">

                <div className="grid md:grid-cols-3 gap-12 items-start">

                    {/* BRAND */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Ügyvédi Iroda
                        </h3>

                        <p className="text-[color:var(--color-secondary)] leading-relaxed mb-6">
                            Stratégiai jogi megoldások komplex helyzetekre —
                            fókuszban a biztonság és a kiszámíthatóság.
                        </p>

                        <p className="text-sm text-[color:var(--color-secondary)]">
                            Budapest
                        </p>
                    </div>

                    {/* NAV */}
                    <div>
                        <h4 className="text-sm font-medium mb-4 text-[color:var(--color-secondary)]">
                            Navigáció
                        </h4>

                        <ul className="space-y-3">
                            {[
                                { label: "Kezdőlap", href: "#" },
                                { label: "Rólunk", href: "#about" },
                                { label: "Szakterületek", href: "#areas" },
                                { label: "Kapcsolat", href: "#contact" },
                            ].map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        className="hover:text-[color:var(--color-primary)] transition"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CONTACT */}
                    <div>
                        <h4 className="text-sm font-medium mb-4 text-[color:var(--color-secondary)]">
                            Kapcsolat
                        </h4>

                        <ul className="space-y-3 text-[color:var(--color-secondary)]">
                            <li>1051 Budapest, Példa utca 12.</li>
                            <li>info@ugyved.hu</li>
                            <li>+36 30 123 4567</li>
                        </ul>
                    </div>

                </div>

                {/* DIVIDER */}
                <div className="my-12 h-[1px] bg-[color:var(--color-border)]" />

                {/* BOTTOM ROW */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[color:var(--color-secondary)]">

                    <p>
                        © {new Date().getFullYear()} Ügyvédi Iroda. Minden jog fenntartva.
                    </p>

                    {/* MICROCOPY (EZ A PRÉMIUM RÉSZ) */}
                    <p className="text-center md:text-right">
                        Diszkrét jogi képviselet, átlátható folyamatok, következetes eredmények.
                    </p>

                </div>
            </div>
        </footer>
    );
};

export default Footer;