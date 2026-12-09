// JoinCommunity.jsx
import { Link } from 'react-router-dom';

function JoinCommunity() {
    return (
        <section className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 sm:p-12 text-slate-950 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    Prêt à développer vos projets créatifs ?
                </h2>
                <p className="text-xs sm:text-sm font-bold opacity-90">
                    Rejoignez des milliers de professionnels et bénéficiez de nos opportunités de financement et de formation.
                </p>
            </div>
            <Link
                to="/register"
                className="bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs px-6 py-3.5 rounded-2xl transition-all whitespace-nowrap"
            >
                Rejoindre la communauté
            </Link>
        </section>
    );
}

export default JoinCommunity;
