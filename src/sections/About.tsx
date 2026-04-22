const About = () => {
    return (
        <section
            id="about"
            className="relative py-28 bg-[color:var(--color-secondary)]/[0.06]"
        >
            {/* subtle background depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-transparent pointer-events-none" />

            <div className="relative max-w-6xl mx-auto px-6">

                {/* HEADER */}
                <div className="mb-20">
                    <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-[color:var(--color-text)]">
                        Rólunk
                    </h2>
                    <div className="w-20 h-[2px] bg-[color:var(--color-accent)]" />
                </div>

                {/* CONTENT */}
                <div className="grid md:grid-cols-2 gap-16 items-start">

                    {/* LEFT: STORY */}
                    <div>
                        <p className="text-xl text-[color:var(--color-text)] mb-6 leading-relaxed">
                            Irodánk célja, hogy komplex jogi helyzetekben is
                            tiszta, átlátható és hatékony megoldásokat nyújtson.
                        </p>

                        <p className="text-[color:var(--color-secondary)] leading-relaxed mb-6">
                            Hiszünk abban, hogy a jog nem pusztán szabályok rendszere,
                            hanem stratégiai eszköz, amely megfelelő alkalmazással
                            valódi biztonságot és előnyt jelenthet ügyfeleink számára.
                        </p>

                        <p className="text-[color:var(--color-secondary)] leading-relaxed">
                            Munkánk során a szakmai precizitást személyes figyelemmel
                            és következetes képviselettel ötvözzük.
                        </p>
                    </div>

                    {/* RIGHT: TRUST / VALUES */}
                    <div className="space-y-8">

                        <div className="p-6 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg)]">
                            <h3 className="font-semibold mb-2 text-[color:var(--color-text)]">
                                Precizitás
                            </h3>
                            <p className="text-sm text-[color:var(--color-secondary)] leading-relaxed">
                                Minden ügyet részleteiben vizsgálunk, hogy ne maradjon rejtett kockázat.
                            </p>
                        </div>

                        <div className="p-6 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg)]">
                            <h3 className="font-semibold mb-2 text-[color:var(--color-text)]">
                                Diszkréció
                            </h3>
                            <p className="text-sm text-[color:var(--color-secondary)] leading-relaxed">
                                Ügyfeleink bizalmát minden helyzetben maximálisan megőrizzük.
                            </p>
                        </div>

                        <div className="p-6 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg)]">
                            <h3 className="font-semibold mb-2 text-[color:var(--color-text)]">
                                Stratégiai gondolkodás
                            </h3>
                            <p className="text-sm text-[color:var(--color-secondary)] leading-relaxed">
                                Nem csak reagálunk, hanem előre gondolkodunk és tervezünk.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;