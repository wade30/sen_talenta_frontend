import { Link } from 'react-router-dom';

export default function Campaigns() {
    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-slate-950 font-bold text-xs tracking-wide border-b border-slate-100 pb-3">
                Campagnes en cours liées
            </h2>
            <div className="border border-blue-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-blue-50/20 to-transparent">
                <div className="space-y-1">
                    <h4 className="text-slate-900 font-bold text-xs tracking-tight">Levée de Fonds - Atelier Dakar 3D</h4>
                    <p className="text-slate-400 text-[11px] font-medium tracking-wide">75% atteint sur l'objectif global</p>
                </div>
                <Link to="/projects/1" className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-[11px] tracking-wide px-4 py-2.5 rounded-xl transition-all shadow-sm whitespace-nowrap text-center">
                    Voir la collecte
                </Link>
            </div>
        </div>
    );
}