
type Testimonials = {
    highlight?: boolean;
    text: string;
    name: string;
}
const testimonials: Testimonials[] = [
    {
        highlight: true,
        text: "Kiemelkedő szakmai felkészültség és végig következetes képviselet. Az egész folyamat során biztonságban éreztem magam.",
        name: "Magánügyfél",
    },
    {
        text: "Gyors, precíz és jól átgondolt jogi megoldások. Minden kérdésemre egyértelmű választ kaptam.",
        name: "Cégvezető",
    },
    {
        text: "Diszkrét és megbízható együttműködés, amely valódi támogatást jelentett egy komplex helyzetben.",
        name: "Ügyfél",
    },
];

const Testimonials = () => {
    const hero: Testimonials = testimonials.find(t => t.highlight) ?? testimonials[0];
    const rest: Testimonials[] = testimonials.filter(t => !t.highlight);

    return (
        <section
            id="testimonials"
            className="relative py-28 bg-[color:var(--color-bg)] text-[color:var(--color-text)]"
        >
            {/* subtle depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-transparent pointer-events-none" />

            <div className="relative max-w-6xl mx-auto px-6">

                {/* HEADER */}
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                        Ügyfél vélemények
                    </h2>
                    <div className="w-20 h-[2px] bg-[color:var(--color-accent)] mx-auto mb-6" />
                    <p className="text-[color:var(--color-secondary)] max-w-xl mx-auto">
                        Ügyfeleink visszajelzései a közös munkáról és az elért eredményekről.
                    </p>
                </div>

                {/* HERO TESTIMONIAL */}
                <div className="mb-16">
                    <div className="relative p-10 md:p-14 rounded-2xl border border-[color:var(--color-border)] bg-gradient-to-br from-white/5 to-transparent">

                        {/* quote mark */}
                        <div className="text-6xl text-[color:var(--color-accent)] opacity-20 mb-6">
                            “
                        </div>

                        <p className="text-xl md:text-2xl leading-relaxed mb-8 max-w-3xl">
                            {hero.text}
                        </p>

                        <div className="flex items-center justify-between">
                            <div className="font-semibold">
                                {hero.name}
                            </div>

                            <div className="text-xs px-3 py-1 rounded-full border border-[color:var(--color-border)] text-[color:var(--color-secondary)]">
                                igazolt vélemény
                            </div>
                        </div>

                        {/* subtle glow */}
                        <div className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_70%)] pointer-events-none" />
                    </div>
                </div>

                {/* SUPPORTING TESTIMONIALS */}
                <div className="grid md:grid-cols-2 gap-8">
                    {rest.map((t, i) => (
                        <div
                            key={i}
                            className="group relative p-6 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg)] transition-all duration-300 hover:border-[color:var(--color-accent)]"
                        >
                            <p className="text-[color:var(--color-secondary)] mb-6 leading-relaxed italic">
                                „{t.text}”
                            </p>

                            <div className="flex items-center justify-between">
                                <div className="font-semibold group-hover:text-[color:var(--color-primary)] transition">
                                    {t.name}
                                </div>

                                <div className="text-xs text-[color:var(--color-secondary)]">
                                    igazolt vélemény
                                </div>
                            </div>

                            {/* glow */}
                            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_70%)] pointer-events-none" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;