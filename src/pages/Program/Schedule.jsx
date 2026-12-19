import {
    HiOutlineCalendar,
    HiOutlineClock,
    HiOutlineLocationMarker,
} from 'react-icons/hi';

const REPERES = [
    { icone: HiOutlineCalendar, label: 'Début du programme', cle: 'startDate' },
    { icone: HiOutlineClock, label: 'Durée', cle: 'duration' },
    { icone: HiOutlineLocationMarker, label: 'Lieu / format', cle: 'location' },
];

/** Panneau latéral des repères pratiques, collé sous la navbar. */
export default function Schedule({ startDate, duration, location }) {
    const valeurs = { startDate, duration, location };

    return (
        <section
            aria-labelledby="programme-reperes"
            className="rounded-[var(--st-radius)] bg-[var(--st-forest)] p-6 text-[var(--st-on-forest)]"
        >
            <h2 id="programme-reperes" className="st-kicker text-[var(--st-sun)]">
                Informations pratiques
            </h2>

            <dl className="mt-5 space-y-0">
                {REPERES.map(({ icone: Icone, label, cle }) => (
                    <div
                        key={cle}
                        className="flex items-start gap-3 border-t border-white/15 py-3.5 first:border-t-0 first:pt-0"
                    >
                        <Icone
                            size={15}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-[var(--st-sun)]"
                        />
                        <div className="min-w-0">
                            <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/50">
                                {label}
                            </dt>
                            <dd className="mt-1 text-[13.5px] font-semibold leading-snug">
                                {valeurs[cle]}
                            </dd>
                        </div>
                    </div>
                ))}
            </dl>

            <a href="#candidature" className="st-btn st-btn--sun mt-6 w-full">
                Postuler
            </a>
        </section>
    );
}
