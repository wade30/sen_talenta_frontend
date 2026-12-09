/** Une option de filtre : bouton radio natif, donc accessible au clavier et lisible par les lecteurs d'écran. */
export default function Choix({ nom, valeur, courant, onChange, children }) {
    return (
        <label className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-[15px] text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
            <input type="radio" name={nom} checked={courant === valeur} onChange={() => onChange(valeur)} className="size-4 accent-blue-600" />
            {children}
        </label>
    );
}
