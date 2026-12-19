import { Link } from 'react-router-dom';
import {
    HiOutlineCheckCircle,
    HiOutlineInformationCircle,
    HiOutlinePaperClip,
    HiOutlineX,
} from 'react-icons/hi';

export default function Details({ program, onClose }) {
    if (!program) return null;

    // Résilience des propriétés selon le format d'objet passé
    const description =
        program.desc ||
        program.description ||
        'Aucune description détaillée disponible pour ce programme.';
    const criteria =
        program.criteria ||
        "Ouvert à toutes les entreprises et porteurs de projets créatifs des pays membres de l'UEMOA/CEDEAO.";

    return (
        <section
            aria-labelledby="details-programme"
            className="relative rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)] p-6 sm:p-8"
        >
            <button
                type="button"
                onClick={onClose}
                aria-label="Fermer les détails"
                className="absolute right-5 top-5 grid size-9 place-items-center rounded-full border border-[var(--st-line)] text-[var(--st-muted)] transition-colors hover:text-[var(--st-ink)]"
            >
                <HiOutlineX size={16} aria-hidden="true" />
            </button>

            <div className="pr-12">
                <p className="st-kicker text-[var(--st-terra)]">Curriculum &amp; éligibilité</p>
                <h2
                    id="details-programme"
                    className="mt-2 font-display text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]"
                >
                    {program.title}
                </h2>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <div>
                    <h3 className="st-kicker flex items-center gap-2 text-[var(--st-muted)]">
                        <HiOutlineInformationCircle size={14} aria-hidden="true" className="text-[var(--st-terra)]" />
                        Description du cursus
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[var(--st-muted)]">
                        {description}
                    </p>
                </div>

                <div>
                    <h3 className="st-kicker flex items-center gap-2 text-[var(--st-muted)]">
                        <HiOutlineCheckCircle size={14} aria-hidden="true" className="text-[var(--st-terra)]" />
                        Critères d’éligibilité
                    </h3>
                    <p className="mt-2 border-l-2 border-[var(--st-sun)] pl-4 text-[13px] leading-relaxed text-[var(--st-ink)]">
                        {criteria}
                    </p>
                </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t border-[var(--st-line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                    {program.duration || '6 mois'} · {program.type || 'Accompagnement'}
                </p>

                <Link to={`/programs/${program.id}`} className="st-btn st-btn--forest">
                    <HiOutlinePaperClip size={15} aria-hidden="true" />
                    Soumettre mon dossier
                </Link>
            </div>
        </section>
    );
}
