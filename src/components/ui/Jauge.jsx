import { fcfa, pct } from '../../lib/format.js';

/** Jauge de financement tissée. Accessible : role=progressbar + valeurs textuelles. */
export default function Jauge({ collecte, objectif, detail = true }) {
    const p = pct(collecte, objectif);
    return (
        <div>
            <div className="jauge" data-atteint={collecte >= objectif} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p} aria-label={`Financé à ${p} %`}>
                <span style={{ width: `${Math.max(p, 2)}%` }} />
            </div>
            {detail && (
                <div className="mt-2 flex items-baseline justify-between gap-3 text-sm">
                    <p><span className="chiffre text-lg font-bold text-slate-900 dark:text-white">{fcfa(collecte)}</span> <span className="text-slate-500 dark:text-slate-400">sur {fcfa(objectif)}</span></p>
                    <p className="chiffre font-bold text-blue-700 dark:text-blue-300">{p} %</p>
                </div>
            )}
        </div>
    );
}
