import { HiOutlineArrowRight, HiOutlineCalendar } from 'react-icons/hi';

const VISUELS = {
    'Musique & Audio': '/img/photos/cours-musique.jpg',
    'Cinéma & Vidéo': '/img/photos/cours-cinema.jpg',
    'Mode & Design': '/img/photos/cours-mode.jpg',
    'Jeux Vidéo & Tech': '/img/photos/projet-afrogame.jpg',
    'Arts Visuels': '/img/photos/portfolio-3.jpg',
};
const VISUEL_DEFAUT = '/img/photos/banniere-accompagnement.jpg';

const STATUTS = {
    Ouvert: 'bg-[var(--st-forest)] text-[var(--st-on-forest)]',
    'En cours': 'bg-[var(--st-sun)] text-[#14231c]',
    Clôturé: 'bg-[var(--st-clay)] text-[var(--st-muted)]',
};

export default function ProgramCard({ program, onSelect, isSelected }) {
    if (!program) return null;

    const durationText = program.duration || '6 Mois';
    const intensityText = program.type || program.intensity || 'Accompagnement';
    const deadlineText = program.deadline || '31 oct. 2026';
    const cohortText = program.cohortSize || '15 entreprises';
    const taglineText = program.tagline || program.description || '';
    const statusText = program.status || 'Ouvert';

    return (
        <article
            className={`group st-lift flex h-full flex-col overflow-hidden rounded-[var(--st-radius)] border bg-[var(--st-card)] ${
                isSelected
                    ? 'border-[var(--st-terra)] ring-1 ring-[var(--st-terra)]'
                    : 'border-[var(--st-line)]'
            }`}
        >
            <div className="relative">
                <div className="st-zoom aspect-[16/9] overflow-hidden bg-[var(--st-clay)]">
                    <img
                        src={VISUELS[program.category] ?? VISUEL_DEFAUT}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover"
                    />
                </div>

                <span
                    className={`absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] ${
                        STATUTS[statusText] ?? STATUTS.Ouvert
                    }`}
                >
                    {statusText}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="st-kicker text-[var(--st-terra)]">{program.category}</span>
                    <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--st-muted)]">
                        <HiOutlineCalendar size={12} aria-hidden="true" className="text-[var(--st-terra)]" />
                        Limite {deadlineText}
                    </span>
                </div>

                <h3 className="mt-3 font-display text-[1.28rem] font-semibold leading-[1.14] tracking-[-0.02em] text-[var(--st-ink)]">
                    {program.title}
                </h3>

                {taglineText && (
                    <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-[var(--st-muted)]">
                        {taglineText}
                    </p>
                )}

                <dl className="mb-4 mt-4 grid grid-cols-2 gap-3 rounded-[1rem] bg-[var(--st-bg)] p-3.5">
                    <div>
                        <dt className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[var(--st-muted)]">
                            Format
                        </dt>
                        <dd className="mt-1 text-[12px] font-semibold leading-snug text-[var(--st-ink)]">
                            {durationText} · {intensityText}
                        </dd>
                    </div>
                    <div>
                        <dt className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[var(--st-muted)]">
                            Cohorte
                        </dt>
                        <dd className="mt-1 text-[12px] font-semibold leading-snug text-[var(--st-ink)]">
                            {cohortText}
                        </dd>
                    </div>
                </dl>

                <button
                    type="button"
                    onClick={onSelect}
                    aria-expanded={Boolean(isSelected)}
                    className="st-btn st-btn--outline st-btn--sm mt-auto w-full"
                >
                    {isSelected ? 'Masquer les modalités' : 'Critères & modalités'}
                    <HiOutlineArrowRight size={13} aria-hidden="true" className="st-arrow" />
                </button>
            </div>
        </article>
    );
}
