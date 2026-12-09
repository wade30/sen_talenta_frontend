import { Link } from 'react-router-dom';
import TitreSection from '../../components/ui/TitreSection.jsx';
import { PARCOURS } from '@/config/brand.js';

/** Un vrai processus séquentiel : la numérotation est ici justifiée. */
export default function Parcours() {
    return (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-labelledby="parcours-titre">
            <TitreSection titre="De l’idée au financement, quatre étapes" texte="On ne lève pas de fonds avant d’avoir un projet solide. C’est ce qui protège les porteurs comme les contributeurs." />
            <h2 id="parcours-titre" className="sr-only">Parcours</h2>
            <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-slate-200 sm:grid-cols-2 lg:grid-cols-4 dark:bg-slate-800">
                {PARCOURS.map((e, i) => (
                    <li key={e.id} className="bg-white p-6 dark:bg-slate-900">
                        <span className="chiffre text-5xl font-extrabold text-amber-400" aria-hidden="true">{i + 1}</span>
                        <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">{e.titre}</h3>
                        <p className="mt-2 text-slate-600 dark:text-slate-300">{e.texte}</p>
                    </li>
                ))}
            </ol>
            <p className="mt-6"><Link to="/ecosystem" className="font-semibold text-blue-700 underline-offset-4 hover:underline dark:text-blue-300">Comprendre le parcours en détail</Link></p>
        </section>
    );
}
