import { HiOutlineSearch } from 'react-icons/hi';

export default function EmptyState({ query, onReset }) {
    return (
        <div className="mx-auto max-w-xl rounded-[var(--st-radius)] border border-dashed border-[var(--st-line)] bg-[var(--st-card)] px-6 py-14 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-[var(--st-clay)] text-[var(--st-terra)]">
                <HiOutlineSearch size={26} aria-hidden="true" />
            </span>

            <h2 className="mt-5 font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--st-ink)]">
                Aucun résultat
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-[var(--st-muted)]">
                {query
                    ? `Aucun contenu ne correspond à « ${query} ». Essayez un terme plus large.`
                    : 'Aucun élément ne correspond aux filtres sélectionnés.'}
            </p>

            <button type="button" onClick={onReset} className="st-btn st-btn--forest st-btn--sm mt-6">
                Réinitialiser la recherche
            </button>
        </div>
    );
}
