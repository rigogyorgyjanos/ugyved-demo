type Areas = {
    title: string;
    highlight?: boolean;
    statement: string;
    outcome: string;
}
const areas: Areas[] = [
    {
        title: "Családjog",
        highlight: true,
        statement: "Érzékeny élethelyzetek jogi kezelése diszkréten és határozottan.",
        outcome: "Biztonságos, átlátható megoldások válás, gyermekelhelyezés és vagyonmegosztás esetén."
    },
    {
        title: "Büntetőjog",

        statement: "Stratégiai védelem a teljes eljárás során.",
        outcome: "Gyors reakció, következetes képviselet és maximális jogi kontroll."
    },
    {
        title: "Ingatlanjog",
        statement: "Stabil jogi háttér ingatlanügyletekhez.",
        outcome: "Kockázatmentes szerződések és biztonságos tranzakciók."
    },
    {
        title: "Cégjog",
        statement: "Jogi struktúra, ami támogatja a növekedést.",
        outcome: "Átlátható működés és hosszú távon fenntartható döntések."
    },
];

const PracticeAreas = () => {
    const hero: Areas = areas.find(a => a.highlight) ?? areas[0];;
    const rest: Areas[] = areas.filter(a => !a.highlight);

    return (
        <section
            id="areas"
            className="relative py-28 bg-[color:var(--color-bg)] text-[color:var(--color-text)]"
        >
            {/* subtle background depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-transparent pointer-events-none" />

            <div className="relative max-w-6xl mx-auto px-6">

                {/* HEADER */}
                <div className="mb-20 text-center">
                    <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                        Szakterületek
                    </h2>
                    <div className="w-20 h-[2px] bg-[color:var(--color-accent)] mx-auto mb-6" />
                    <p className="text-[color:var(--color-secondary)] max-w-xl mx-auto">
                        Célzott jogi megoldások komplex helyzetekre — fókuszban a biztonság és a kiszámíthatóság.
                    </p>
                </div>

                {/* EDITORIAL LAYOUT */}
                <div className="grid md:grid-cols-3 gap-8">

                    {/* HERO CARD */}
                    <div className="md:col-span-2 group relative overflow-hidden rounded-2xl border border-[color:var(--color-border)] transition-all duration-300 hover:border-[color:var(--color-accent)] flex flex-col justify-end">

                        {/* BACKGROUND IMAGE URL-ből */}
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: "url(/csalad_jog.jpg)"
                            }}
                        />

                        {/* overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent" />

                        {/* CONTENT */}
                        <div className="relative z-10 p-10">
                            <h3 className="text-2xl font-semibold mb-4 text-white group-hover:text-[color:var(--color-primary)] transition">
                                {hero.title}
                            </h3>

                            <p className="text-lg mb-4 text-white/60">
                                {hero.statement}
                            </p>

                            <p className="text-[color:var(--color-secondary)] leading-relaxed max-w-xl">
                                {hero.outcome}
                            </p>
                        </div>

                        {/* glow */}
                        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_70%)] pointer-events-none" />
                    </div>

                    {/* SIDE CARDS */}
                    <div className="flex flex-col gap-8">
                        {rest.map((area) => (
                            <div
                                key={area.title}
                                className="group relative p-6 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg)] transition-all duration-300 hover:border-[color:var(--color-accent)]"
                            >
                                <h3 className="font-semibold mb-2 group-hover:text-[color:var(--color-primary)] transition">
                                    {area.title}
                                </h3>

                                <p className="text-sm text-[color:var(--color-text)] mb-2">
                                    {area.statement}
                                </p>

                                <p className="text-sm text-[color:var(--color-secondary)] leading-relaxed">
                                    {area.outcome}
                                </p>

                                {/* subtle glow */}
                                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_70%)] pointer-events-none" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-24 text-center">
                    <p className="mb-6 text-[color:var(--color-secondary)]">
                        Kérdése van? Beszéljen közvetlenül ügyvéddel.
                    </p>

                    <button className="px-8 py-4 rounded-xl bg-[color:var(--color-primary)] text-white font-medium hover:opacity-90 transition">
                        Kapcsolatfelvétel
                    </button>
                </div>
            </div>
        </section>
    );
};

export default PracticeAreas;