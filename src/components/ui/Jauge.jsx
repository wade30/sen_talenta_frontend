import { fcfa, pct } from '../../lib/format.js';

/** Jauge de financement V3 : un filet terracotta. Accessible : role=progressbar. */
export default function Jauge({ collecte, objectif, detail = true, ton = 'terra' }) {
    const p = pct(collecte, objectif);
    return (
        <div>
            <div
                className="st-meter"
                data-ton={collecte >= objectif ? 'forest' : ton}
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={p}
                aria-label={`Financé à ${p} %`}
            >
                <span style={{ width: `${Math.max(p, 2)}%` }} />
            </div>
            {detail && (
                <div className="mt-2.5 flex items-baseline justify-between gap-3 text-sm">
                    <p>
                        <span className="chiffre text-lg font-semibold text-[var(--st-ink)]">
                            {fcfa(collecte)}
                        </span>{' '}
                        <span className="text-[var(--st-muted)]">sur {fcfa(objectif)}</span>
                    </p>
                    <p className="chiffre whitespace-nowrap font-semibold text-[var(--st-terra)]">
                        {p} %
                    </p>
                </div>
            )}
        </div>
    );
}
