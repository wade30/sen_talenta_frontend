// Register.jsx

function Register({ event }) {
    return (
        <section
            id="inscription"
            aria-labelledby="event-pass"
            className="scroll-mt-24 rounded-[var(--st-radius)] bg-[var(--st-forest)] p-6 text-[var(--st-on-forest)] sm:p-7"
        >
            <p className="st-kicker text-[var(--st-sun)]">Pass événement</p>

            <h2
                id="event-pass"
                className="mt-3 font-display text-[1.7rem] font-semibold leading-[1.02] tracking-[-0.03em]"
            >
                Réserver ma place
            </h2>

            <p className="mt-2 text-[12px] leading-relaxed text-[#fbf6e9]/65">
                {event.date} · {event.time}
            </p>

            <div className="mt-5 border-y border-white/15 py-4">
                <p className="font-display text-[1.5rem] font-semibold leading-[1.1] text-[var(--st-sun)]">
                    {event.price}
                </p>
                <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/50">
                    {event.format}
                </p>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="mt-5 space-y-3">
                <div>
                    <label
                        htmlFor="pass-nom"
                        className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#fbf6e9]/55"
                    >
                        Nom complet
                    </label>
                    <input
                        id="pass-nom"
                        type="text"
                        autoComplete="name"
                        className="st-field"
                        required
                    />
                </div>

                <div>
                    <label
                        htmlFor="pass-email"
                        className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#fbf6e9]/55"
                    >
                        Adresse e-mail
                    </label>
                    <input
                        id="pass-email"
                        type="email"
                        autoComplete="email"
                        className="st-field"
                        required
                    />
                </div>

                <button type="submit" className="st-btn st-btn--sun w-full">
                    Réserver mon pass
                </button>

                <p className="text-center font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/45">
                    Confirmation par e-mail
                </p>
            </form>
        </section>
    );
}

export default Register;
