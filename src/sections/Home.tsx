const Home = () => {
    return (
        <section
            id="home"
            className="relative overflow-hidden py-32 text-[color:var(--color-text)]"
        >
            {/* HERO BACKGROUND IMAGE */}
            <div className="absolute inset-0">
                <img
                    src="/hero_banner.jpg"
                    alt="Ügyvédi iroda háttér"
                    className="w-full h-full object-cover"
                />

                {/* overlay gradient + darkening */}
                <div className="absolute inset-0 bg-black/50" />
                <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--color-primary)]/20 via-black/40 to-[color:var(--color-accent)]/10" />
            </div>

            {/* CONTENT */}
            <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                {/* LEFT */}
                <div>
                    <div className="mb-6 text-sm tracking-widest uppercase text-[color:var(--color-accent)]">
                        Megbízható jogi képviselet
                    </div>

                    <h1 className="text-5xl md:text-6xl font-semibold leading-tight mb-6 text-white">
                        Stratégiai jogi
                        <span className="block text-[color:var(--color-accent)]">
                            megoldások
                        </span>
                        vállalkozásoknak
                    </h1>

                    <p className="text-white/80 text-lg mb-8 max-w-lg leading-relaxed">
                        Több mint 20 év tapasztalat komplex jogi ügyek kezelésében.
                        Precizitás, diszkréció és eredményorientált gondolkodás.
                    </p>

                    <div className="flex gap-4">
                        <button className="bg-[color:var(--color-primary)] text-white px-6 py-3 rounded-md hover:opacity-90 transition">
                            Konzultáció
                        </button>

                        <button className="border border-white/30 text-white px-6 py-3 rounded-md hover:border-[color:var(--color-accent)] hover:text-[color:var(--color-accent)] transition">
                            Szakterületek
                        </button>
                    </div>
                </div>

                {/* RIGHT (glass card on top of banner) */}
                <div className="relative">
                    {/* image background layer */}
                    <div className="absolute inset-0 rounded-xl overflow-hidden">
                        <img
                            src="/lawyer2.jpg"
                            alt="Ügyvédi iroda"
                            className="w-full h-full object-cover"
                        />

                        {/* dark overlay for readability */}
                        <div className="absolute inset-0 bg-black/40" />
                    </div>
                    <div className="relative aspect-[4/5] rounded-xl border border-white/20 bg-black/10 p-6 flex flex-col justify-end shadow-lg">
                        <div>
                            <div className="text-2xl font-semibold mb-2 text-white">
                                Dr. Kovács Péter
                            </div>

                            <div className="text-sm text-white/70 mb-4">
                                Ügyvéd, gazdasági jog
                            </div>

                            <div className="h-px bg-white/20 mb-4" />

                            <ul className="text-sm text-white/70 space-y-2">
                                <li>• 20+ év tapasztalat</li>
                                <li>• 500+ lezárt ügy</li>
                                <li>• Nemzetközi ügyfelek</li>
                            </ul>
                        </div>


                    </div>


                </div>
            </div>
        </section>
    );
};

export default Home;