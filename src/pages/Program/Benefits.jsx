import { HiOutlineSparkles } from 'react-icons/hi';

const BENEFITS = [
    'Accès prioritaire aux investisseurs de la plateforme TALENTA',
    'Certification reconnue dans l’écosystème EdTech NAATANGUE IN',
    'Coaching individuel hebdomadaire',
    'Accès au réseau d’alumni et opportunités de coproduction',
];

/** Panneau des avantages inclus, posé sous les repères pratiques. */
export default function Benefits() {
    return (
        <section
            aria-labelledby="programme-avantages"
            className="rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-clay)] p-6"
        >
            <h2
                id="programme-avantages"
                className="st-kicker flex items-center gap-2 text-[var(--st-terra)]"
            >
                <HiOutlineSparkles size={13} aria-hidden="true" />
                Avantages inclus
            </h2>

            <ul className="mt-5 space-y-3">
                {BENEFITS.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                        <span
                            aria-hidden="true"
                            className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-[var(--st-terra)]"
                        />
                        <span className="text-[13px] leading-relaxed text-[var(--st-ink)]">
                            {b}
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
