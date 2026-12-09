import Button from '../../components/ui/Button.jsx';
import { FEATURES } from '../../config/features.js';

export default function OffresApercu() {
    if (!FEATURES.freemium) return null;
    return (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-labelledby="offres-apercu">
            <div className="motif-wax-soft grid gap-6 rounded-3xl border border-slate-200 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center dark:border-slate-800">
                <div className="max-w-2xl rounded-2xl bg-white/90 p-6 dark:bg-slate-900/90">
                    <h2 id="offres-apercu" className="text-3xl font-extrabold text-slate-900 dark:text-white">L’essentiel est gratuit</h2>
                    <p className="mt-2 text-lg text-slate-700 dark:text-slate-200">Créer un profil, explorer les projets et suivre le parcours de structuration ne coûte rien. Des services de visibilité pourront s’ajouter pour les porteurs qui veulent aller plus loin.</p>
                </div>
                <Button to="/pricing" taille="lg">Voir les offres</Button>
            </div>
        </section>
    );
}
