import { Link } from 'react-router-dom';
import {
    HiOutlineBookOpen, HiOutlineLightBulb, HiOutlineSpeakerphone,
    HiOutlineUserGroup, HiOutlineCash,
} from 'react-icons/hi';

// Les cinq accès de la présentation V1 : chacun mène à un module déjà présent dans les routes.
const PILIERS = [
    { label: 'Formations', texte: 'Développez vos compétences', to: '/training', Icone: HiOutlineBookOpen, teinte: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' },
    { label: 'Projets', texte: 'Portez vos idées', to: '/projects', Icone: HiOutlineLightBulb, teinte: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' },
    { label: 'Opportunités', texte: 'Appels à projets, résidences, concours', to: '/opportunities', Icone: HiOutlineSpeakerphone, teinte: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' },
    { label: 'Accompagnement', texte: 'Mentorat et expertise', to: '/programs', Icone: HiOutlineUserGroup, teinte: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300' },
    { label: 'Financements', texte: 'Connectez-vous aux ressources', to: '/pricing', Icone: HiOutlineCash, teinte: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' },
];

/** Bande d'accès rapide posée à cheval sur le bas du Hero. */
export default function Piliers() {
    return (
        <section className="relative z-10 -mt-10 px-4 sm:px-6 lg:px-8" aria-label="Accès rapides">
            <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-lg md:grid-cols-5 dark:border-slate-700 dark:bg-slate-700">
                {PILIERS.map(({ label, texte, to, Icone, teinte }, i) => (
                    <li key={label} className={i === PILIERS.length - 1 ? 'col-span-2 md:col-span-1' : ''}>
                        <Link to={to} className="flex h-full flex-col items-center gap-2 bg-white px-4 py-5 text-center transition-colors hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800">
                            <span className={`grid size-12 place-items-center rounded-full ${teinte}`} aria-hidden="true"><Icone size={24} /></span>
                            <span className="font-display text-base font-extrabold text-slate-900 dark:text-white">{label}</span>
                            <span className="text-sm leading-snug text-slate-600 dark:text-slate-300">{texte}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
