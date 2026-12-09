import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlinePlusCircle, HiOutlineLightningBolt, HiOutlineAcademicCap, HiOutlineCreditCard } from 'react-icons/hi';

export default function QuickActions() {
    const actions = [
        {
            label: 'Nouveau Projet',
            desc: 'Soumettre un dossier de financement',
            link: '/dashboard/projects',
            icon: HiOutlinePlusCircle,
            btnBg: 'bg-amber-500 hover:bg-amber-600 text-slate-950'
        },
        {
            label: 'Campagne de Bourse',
            desc: 'Lancer un appel à candidatures',
            link: '/dashboard/campaigns',
            icon: HiOutlineLightningBolt,
            btnBg: 'bg-slate-800 hover:bg-slate-700 text-white'
        },
        {
            label: 'Réserver Mentorat',
            desc: 'Prendre rendez-vous avec un expert',
            link: '/dashboard/mentoring',
            icon: HiOutlineAcademicCap,
            btnBg: 'bg-slate-800 hover:bg-slate-700 text-white'
        },
        {
            label: 'Porte-monnaie',
            desc: 'Gérer vos retraits et dépôts',
            link: '/dashboard/wallet',
            icon: HiOutlineCreditCard,
            btnBg: 'bg-slate-800 hover:bg-slate-700 text-white'
        }
    ];

    return (
        <div className="space-y-3">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-400">Actions Rapides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {actions.map((act, idx) => {
                    const Icon = act.icon;
                    return (
                        <Link
                            key={idx}
                            to={act.link}
                            className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-4 flex items-center justify-between gap-3 transition-all group"
                        >
                            <div className="space-y-0.5">
                                <p className="text-xs font-black uppercase text-white group-hover:text-amber-500 transition-colors">
                                    {act.label}
                                </p>
                                <p className="text-[10px] text-slate-500 font-medium line-clamp-1">{act.desc}</p>
                            </div>
                            <div className={`p-2 rounded-xl shrink-0 transition-all ${act.btnBg}`}>
                                <Icon size={18} />
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}