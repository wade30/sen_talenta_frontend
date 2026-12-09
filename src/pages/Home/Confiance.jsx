import { HiOutlineLockClosed, HiOutlineCollection, HiOutlineBadgeCheck } from 'react-icons/hi';
import Button from '../../components/ui/Button.jsx';

const POINTS = [
    { icon: HiOutlineLockClosed, titre: 'Aucune donnée bancaire chez nous', texte: 'Les paiements passent par Wave, Orange Money, Free Money ou Stripe. Nous ne voyons jamais votre numéro de carte.' },
    { icon: HiOutlineCollection, titre: 'Des fonds libérés par jalons', texte: 'L’argent collecté est débloqué étape après étape, quand le porteur justifie l’avancement du projet.' },
    { icon: HiOutlineBadgeCheck, titre: 'Des porteurs vérifiés', texte: 'Identité contrôlée et dossier examiné par l’équipe SENTALENTA avant toute mise en ligne.' },
];

export default function Confiance() {
    return (
        <section className="bg-slate-900 py-16 text-white" aria-labelledby="confiance-titre">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                <div className="lg:col-span-4">
                    <h2 id="confiance-titre" className="text-3xl font-extrabold sm:text-4xl">Votre argent est suivi, de la contribution au projet</h2>
                    <Button to="/trust" variante="soleil" className="mt-6">Voir comment nous protégeons les fonds</Button>
                </div>
                <ul className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
                    {POINTS.map(({ icon: Icon, titre, texte }) => (
                        <li key={titre}>
                            <Icon size={28} className="text-amber-300" aria-hidden="true" />
                            <h3 className="mt-3 text-lg font-bold">{titre}</h3>
                            <p className="mt-1.5 text-slate-300">{texte}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
