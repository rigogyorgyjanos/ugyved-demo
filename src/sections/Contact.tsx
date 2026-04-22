const Contact = () => {
    return (
        <section
            id="contact"
            className="relative py-28 bg-[color:var(--color-secondary)]/[0.06]"
        >
            {/* subtle depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-transparent pointer-events-none" />

            <div className="relative max-w-6xl mx-auto px-6">

                {/* HEADER */}
                <div className="mb-20">
                    <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-[color:var(--color-text)]">
                        Kapcsolat
                    </h2>
                    <div className="w-20 h-[2px] bg-[color:var(--color-accent)]" />
                </div>

                {/* CONTENT */}
                <div className="grid md:grid-cols-2 gap-16 items-start">

                    {/* LEFT: CONTACT INFO */}
                    <div>

                        <p className="text-xl text-[color:var(--color-text)] mb-6 leading-relaxed">
                            Vegye fel velünk a kapcsolatot, és beszélje át ügyét egy ügyvéddel.
                        </p>

                        <p className="text-[color:var(--color-secondary)] mb-10 leading-relaxed">
                            Minden megkeresést bizalmasan kezelünk, és rövid időn belül visszajelzünk.
                        </p>

                        <div className="space-y-6 mb-10">

                            <div>
                                <p className="text-sm text-[color:var(--color-secondary)]">
                                    Cím
                                </p>
                                <p className="font-medium text-[color:var(--color-text)]">
                                    1051 Budapest, Példa utca 12.
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-[color:var(--color-secondary)]">
                                    Email
                                </p>
                                <p className="font-medium text-[color:var(--color-text)]">
                                    info@ugyved.hu
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-[color:var(--color-secondary)]">
                                    Telefon
                                </p>
                                <p className="font-medium text-[color:var(--color-text)]">
                                    +36 30 123 4567
                                </p>
                            </div>

                        </div>

                        <button className="px-8 py-4 rounded-xl bg-[color:var(--color-primary)] text-white font-medium hover:opacity-90 transition">
                            Időpont egyeztetés
                        </button>
                    </div>

                    {/* RIGHT: GOOGLE MAP */}
                    <div className="relative w-full h-[400px] rounded-2xl overflow-hidden border border-[color:var(--color-border)]">
                        <iframe
                            title="Térkép"
                            src="https://www.google.com/maps?q=Budapest,+1051+Példa+utca+12&output=embed"
                            className="w-full h-full border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />

                        {/* subtle overlay */}
                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/10 to-transparent" />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;