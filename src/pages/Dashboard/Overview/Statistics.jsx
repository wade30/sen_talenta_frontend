import 'react';
import Statistics from './Statistics';
import Charts from './Charts';
import QuickActions from './QuickActions';
import RecentActivities from './RecentActivities';
import Notifications from './Notifications';

export default function Overview() {
    return (
        <div className="space-y-8 pb-12">
            {/* Header de bienvenue */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-900 pb-6">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                            Espace Créateur
                        </span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                        Tableau de bord
                    </h1>
                    <p className="text-xs text-slate-400 font-medium mt-1">
                        Ravi de vous revoir ! Voici la synthèse de vos activités et de vos financements.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <span className="text-[11px] font-mono text-slate-500 font-bold bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl">
                        Dernière sync : Aujourd'hui, 10:45
                    </span>
                </div>
            </div>

            {/* 1. Cartes de Statistiques Principales */}
            <Statistics />

            {/* 2. Raccourcis d'actions rapides */}
            <QuickActions />

            {/* 3. Section Graphiques & Analytiques */}
            <Charts />

            {/* 4. Section Activités Récents & Notifications */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <RecentActivities />
                </div>
                <div>
                    <Notifications />
                </div>
            </div>
        </div>
    );
}