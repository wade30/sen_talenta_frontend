import { Link } from 'react-router-dom';
import { HiOutlineSupport } from 'react-icons/hi';

export default function ContactSupport() {
    return (
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 text-slate-950 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-950/10 flex items-center justify-center shrink-0">
                    <HiOutlineSupport size={24} />
                </div>
                <div className="space-y-0.5 text-center sm:text-left">
                    <h3 className="text-lg font-bold tracking-tight">Vous ne trouvez pas votre réponse ?</h3>
                    <p className="text-xs font-bold opacity-90">Notre équipe de support est là pour vous accompagner au quotidien.</p>
                </div>
            </div>

            <Link
                to="/contact"
                className="bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all whitespace-nowrap shadow-md"
            >
                Contacter le support
            </Link>
        </div>
    );
}