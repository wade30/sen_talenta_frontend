import { Link } from 'react-router-dom';
import { HiOutlineLocationMarker, HiOutlineArrowRight } from 'react-icons/hi';

const AVATARS = {
    t1: '/img/avatars/a2.jpg',
    t2: '/img/avatars/a1.jpg',
    t3: '/img/avatars/a4.jpg',
    t4: '/img/avatars/a3.jpg',
};

export default function Grid({ talents = [], onReset }) {
    if (talents.length === 0) {
        return (
            <div className="rounded-[1.75rem] bg-[var(--st-sun)] px-6 py-14 text-center">
                <p className="st-kicker text-[#14231c]/70">Aucun résultat</p>
                <p className="mx-auto mt-4 max-w-md font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.02em] text-[#14231c]">
                    Aucun talent ne correspond à cette recherche.
                </p>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#14231c]/75">
                    Essayez un autre mot-clé ou repartez de tout l’annuaire.
                </p>
                <button
                    type="button"
                    onClick={onReset}
                    className="st-btn st-btn--ink st-btn--sm mt-6"
                >
                    Voir tous les talents
                </button>
            </div>
        );
    }

    return (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {talents.map((t, idx) => {
                const talentId = t.id || String(idx);
                const name = t.name || t.title || "Talent Anonyme";
                const role = t.role || t.promoter || "Créatif ICC";
                const initial = name.charAt(0).toUpperCase();
                const disponible = (t.availability || t.status) === 'Disponible';
                const avatar = t.avatar || AVATARS[talentId];

                return (
                    <li key={talentId} className="talenta-result h-full">
                        <article className="group st-card st-lift flex h-full flex-col overflow-hidden rounded-[1.6rem] ring-1 ring-[var(--st-line)]">
                            <Link
                                to={`/talents/${talentId}`}
                                aria-label={`Voir le profil de ${name}`}
                                className="st-zoom relative block aspect-[4/5] overflow-hidden bg-[var(--st-clay)]"
                            >
                                {avatar ? (
                                    <img
                                        src={avatar}
                                        alt=""
                                        loading="lazy"
                                        className="size-full object-cover"
                                    />
                                ) : (
                                    <span
                                        aria-hidden="true"
                                        className="grid size-full place-items-center font-display text-[4rem] font-semibold text-[var(--st-forest)]"
                                    >
                                        {initial}
                                    </span>
                                )}

                                <span aria-hidden="true" className="st-veil absolute inset-0 opacity-80" />

                                <span
                                    className={`absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${
                                        disponible
                                            ? 'bg-[var(--st-sun)] text-[#14231c]'
                                            : 'bg-white/85 text-[#14231c] backdrop-blur'
                                    }`}
                                >
                                    {t.availability || t.status || 'En projet'}
                                </span>

                                <span className="absolute inset-x-4 bottom-4 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#fbf6e9]/90">
                                    <HiOutlineLocationMarker size={12} aria-hidden="true" />
                                    {t.location || 'Dakar, Sénégal'}
                                </span>
                            </Link>

                            <div className="flex flex-1 flex-col p-5">
                                <p className="st-kicker text-[var(--st-terra)]">
                                    {t.category || 'Industries créatives'}
                                </p>

                                <h3 className="mt-2 font-display text-[1.3rem] font-semibold leading-[1.1] tracking-[-0.025em] text-[var(--st-ink)]">
                                    <Link to={`/talents/${talentId}`} className="st-underline">
                                        {name}
                                    </Link>
                                </h3>

                                <p className="mt-1.5 text-[12px] font-semibold text-[var(--st-muted)]">
                                    {role}
                                </p>

                                {t.description && (
                                    <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-[var(--st-muted)]">
                                        {t.description}
                                    </p>
                                )}

                                {t.skills && t.skills.length > 0 && (
                                    <ul className="mt-4 flex flex-wrap gap-1.5">
                                        {t.skills.slice(0, 3).map((skill, sIdx) => (
                                            <li
                                                key={sIdx}
                                                className="rounded-full bg-[var(--st-clay)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--st-forest)] dark:text-[var(--st-sun)]"
                                            >
                                                {skill}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <div className="mt-auto pt-5">
                                    <Link
                                        to={`/talents/${talentId}`}
                                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[var(--st-line)] text-[12px] font-semibold text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)]"
                                    >
                                        Voir le profil
                                        <HiOutlineArrowRight size={14} aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    </li>
                );
            })}
        </ul>
    );
}
