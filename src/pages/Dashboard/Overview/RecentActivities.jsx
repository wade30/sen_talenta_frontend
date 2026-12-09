import React from 'react';
import { HiOutlineCheckCircle, HiOutlineClock, HiOutlineDocumentText } from 'react-icons/hi';

export default function RecentActivities() {
    const activities = [
        {
            id: 1,
            title: 'Bourse "Cinéma Numérique" accordée',
            desc: 'Votre projet a été retenu pour le financement de la phase 1.',
            date: 'Il y a 2 heures',
            icon: HiOutlineCheckCircle,
            color: 'text-emerald-500 bg-emerald-500/10'
        },
        {
            id: 2,
            title: 'Nouveau commentaire de votre Mentor',
            desc: 'Samba Diallo a évalué le pitch deck de votre projet documentaire.',
            date: 'Hier à 16:30',
            icon: HiOutlineDocumentText,
            color: 'text-amber-500 bg-amber-500/10'
        },
        {
            id: 3,
            title: 'Demande de vérification en cours',
            desc: 'Mise à jour des pièces justificatives pour le wallet.',
            date: '3 août 2026',
            icon: HiOutlineClock,
            color: 'text-blue-500 bg-blue-500/10'
        }
    ];

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
            <div className="border-b border-slate-800/80 pb-4">
                <h2 className="text-sm font-black uppercase text-white">Activités Récents</h2>
                <p className="text-[11px] text-slate-400 font-medium">Historique de vos dernières interactions</p>
            </div>

            <div className="space-y-4">
                {activities.map((item) => {
                    const Icon = item.icon;
                    return (
                        <div key={item.id} className="flex items-start gap-4 p-3 rounded-2xl hover:bg-slate-950 transition-colors">
                            <div className={`p-2.5 rounded-xl shrink-0 ${item.color}`}>
                                <Icon size={20} />
                            </div>
                            <div className="space-y-0.5 flex-1">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xs font-bold uppercase text-white">{item.title}</h3>
                                    <span className="text-[10px] text-slate-500 font-mono">{item.date}</span>
                                </div>
                                <p className="text-[11px] text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}