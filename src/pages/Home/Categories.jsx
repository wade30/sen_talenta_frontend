import { Link } from 'react-router-dom';
import TitreSection from '../../components/ui/TitreSection.jsx';
import { SECTEURS } from '@/config/brand.js';

const DESCRIPTIONS = {
    musique: 'Albums, clips, tournées, studios',
    audiovisuel: 'Films, documentaires, séries',
    mode: 'Collections, ateliers, savoir-faire textile',
    'arts-visuels': 'Peinture, photo, fresques, galeries',
    contenu: 'Podcasts, chaînes, webséries',
    evenementiel: 'Festivals, concerts, résidences',
};
const TEINTES = ['bg-violet-100 dark:bg-violet-900/30', 'bg-blue-100 dark:bg-blue-900/30', 'bg-amber-100 dark:bg-amber-900/30', 'bg-rose-100 dark:bg-rose-900/30', 'bg-sky-100 dark:bg-sky-900/30', 'bg-emerald-100 dark:bg-emerald-900/30'];

export default function Categories() {
    return (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-labelledby="secteurs">
            <TitreSection titre="Six secteurs créatifs, un même parcours" texte="Choisissez le domaine qui vous parle et découvrez les projets qui le font vivre." />
            <h2 id="secteurs" className="sr-only">Secteurs</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {SECTEURS.map((s, i) => (
                    <li key={s.id}>
                        <Link to={`/projects?secteur=${s.id}`} className={`flex h-full flex-col justify-between rounded-2xl p-6 transition-transform hover:-translate-y-0.5 ${TEINTES[i]}`}>
                            <span className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">{s.label}</span>
                            <span className="mt-6 text-slate-700 dark:text-slate-200">{DESCRIPTIONS[s.id]}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
