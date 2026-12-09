import { useState } from 'react';
import { HiOutlineAdjustments, HiOutlineSearch } from 'react-icons/hi';
import Button from './Button.jsx';

const CHAMP = 'h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base dark:border-slate-600 dark:bg-slate-900';

/** Colonne de filtres commune (Opportunités, Academy) : recherche + groupes en boutons radio ou en liste. Repliable sur mobile. */
export default function PanneauFiltres({ groupes, valeurs, maj, reinitialiser, actifs, placeholder }) {
    const [ouvert, setOuvert] = useState(false);
    return (
        <aside aria-label="Filtres">
            <button type="button" aria-expanded={ouvert} onClick={() => setOuvert((o) => !o)} className="flex h-11 w-full items-center rounded-xl border border-slate-300 px-4 font-semibold text-slate-800 lg:hidden dark:border-slate-600 dark:text-slate-100">
                <HiOutlineAdjustments size={20} className="mr-2" aria-hidden="true" />Filtres{actifs > 0 && ` (${actifs})`}
            </button>
            <div className={`${ouvert ? 'mt-3 block' : 'hidden'} space-y-6 lg:mt-0 lg:block`}>
                <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
                    <HiOutlineSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={20} aria-hidden="true" />
                    <input type="search" aria-label={placeholder} placeholder={placeholder} defaultValue={valeurs.q} onChange={(e) => maj({ q: e.target.value })} className={`${CHAMP} pl-11`} />
                </form>
                {groupes.map((g) => g.type === 'liste' ? (
                    <div key={g.cle}>
                        <label htmlFor={g.cle} className="mb-1 block font-bold text-slate-900 dark:text-white">{g.titre}</label>
                        <select id={g.cle} value={valeurs[g.cle]} onChange={(e) => maj({ [g.cle]: e.target.value })} className={CHAMP}>
                            <option value="all">{g.tous}</option>
                            {g.options.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                        </select>
                    </div>
                ) : (
                    <fieldset key={g.cle}>
                        <legend className="mb-1 font-bold text-slate-900 dark:text-white">{g.titre}</legend>
                        {[['all', g.tous], ...g.options].map(([id, label]) => (
                            <label key={id} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-[15px] text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
                                <input type="radio" name={g.cle} checked={valeurs[g.cle] === id} onChange={() => maj({ [g.cle]: id })} className="size-4 accent-blue-600" />{label}
                            </label>
                        ))}
                    </fieldset>
                ))}
                <Button variante="contour" taille="sm" onClick={reinitialiser} disabled={actifs === 0}>Réinitialiser les filtres</Button>
            </div>
        </aside>
    );
}
