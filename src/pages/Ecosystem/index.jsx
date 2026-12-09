import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';
import { BRAND, PARCOURS } from '../../config/brand.js';
import { fcfa } from '../../lib/format.js';

const ACTEURS = [
    { nom: 'Porteurs de projets', role: 'Présentent leur projet, suivent leurs levées de fonds et rendent compte de l’avancement.' },
    { nom: 'Contributeurs et diaspora', role: 'Soutiennent les projets, reçoivent un reçu et suivent la création de valeur.' },
    { nom: 'Investisseurs', role: 'Accèdent aux projets structurés après vérification d’identité.' },
    { nom: 'Coachs et mentors', role: 'Accompagnent la structuration : budget, équipe, jalons, documents administratifs.' },
    { nom: 'Équipe NAATANGUE IN', role: 'Valide les dossiers, libère les fonds par jalons, protège les intérêts de chacun.' },
];

const CHANTIERS = [
    ['Modèle d’investissement', 'Définir les formes de soutien et les conditions de retour de valeur.'],
    ['Cadre juridique', 'Identifier la réglementation applicable et les partenaires financiers réglementés.'],
    ['Éducation', 'Former les porteurs de projets et les futurs investisseurs.'],
    ['Traçabilité', 'Sécuriser les fonds et suivre leur usage de bout en bout.'],
];

export default function Ecosystem() {
    return (
        <div>
            <header className="bg-slate-900 text-white">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                    <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">Du projet à l’investissement : comment fonctionne SEN TALENTA</h1>
                    <p className="mt-5 max-w-2xl text-lg text-slate-200">{BRAND.tagline} Nous accompagnons chaque porteur de projet depuis la structuration jusqu’au financement et au développement.</p>
                </div>
                <div className="bande-wax" aria-hidden="true" />
            </header>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="etapes">
                <h2 id="etapes" className="text-3xl font-extrabold">Quatre étapes, dans cet ordre</h2>
                <ol className="mt-8 space-y-0">
                    {PARCOURS.map((e, i) => (
                        <li key={e.id} className="grid gap-4 border-t border-slate-200 py-6 sm:grid-cols-[80px_220px_1fr] dark:border-slate-800">
                            <span className="chiffre text-5xl font-extrabold text-amber-400" aria-hidden="true">{i + 1}</span>
                            <h3 className="text-2xl font-bold">{e.titre}</h3>
                            <p className="text-lg text-slate-700 dark:text-slate-200">{e.texte}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="bg-slate-100 py-16 dark:bg-slate-900" aria-labelledby="acteurs">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 id="acteurs" className="text-3xl font-extrabold">Qui fait quoi</h2>
                    <dl className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
                        {ACTEURS.map((a) => (
                            <div key={a.nom} className="border-l-4 border-blue-600 pl-4"><dt className="text-lg font-bold">{a.nom}</dt><dd className="mt-1 text-slate-700 dark:text-slate-200">{a.role}</dd></div>
                        ))}
                    </dl>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="mvp">
                <h2 id="mvp" className="text-3xl font-extrabold">Une plateforme construite pas à pas</h2>
                <p className="mt-3 max-w-2xl text-lg text-slate-700 dark:text-slate-200">Nous commençons par l’essentiel : profils, projets, mentorat et Academy. Le financement participatif ouvre une fois le cadre réglementaire validé. Le projet bénéficie d’un financement initial de <strong>{fcfa(BRAND.financeur.montant)}</strong> du {BRAND.financeur.nom}.</p>
                <h3 className="mt-10 text-xl font-bold">Chantiers en cours avant l’ouverture de la collecte</h3>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                    {CHANTIERS.map(([t, d]) => <li key={t} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><p className="font-bold">{t}</p><p className="mt-1 text-slate-600 dark:text-slate-300">{d}</p></li>)}
                </ul>
                <div className="mt-10 flex flex-wrap gap-3"><Button to="/auth/register?role=creative">Présenter mon projet</Button><Button to="/trust" variante="contour">Comment les fonds sont protégés</Button></div>
                <p className="mt-6 text-sm text-slate-500">Portée par {BRAND.porteurs.join(' et ')}. <Link to="/partners" className="underline">Voir les partenaires</Link></p>
            </section>
        </div>
    );
}
