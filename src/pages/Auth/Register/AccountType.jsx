import React from 'react';
import { HiOutlineSparkles, HiOutlineBriefcase, HiOutlineAcademicCap } from 'react-icons/hi';

export default function AccountType({ selectedRole, onSelectRole }) {
    const roles = [
        {
            id: 'ARTISTE',
            label: 'Créateur / Artiste',
            desc: 'Présentez vos projets et trouvez des financements',
            icon: HiOutlineSparkles
        },
        {
            id: 'INVESTISSEUR',
            label: 'Investisseur / Mécène',
            desc: 'Soutenez les industries créatives et émergentes',
            icon: HiOutlineBriefcase
        },
        {
            id: 'COACH',
            label: 'Coach / Mentor',
            desc: 'Accompagnez et formez les talents de demain',
            icon: HiOutlineAcademicCap
        }
    ];

    return (
        <div className="space-y-3 font-sans antialiased">
            <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                Choisissez votre profil
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {roles.map((role) => {
                    const Icon = role.icon;
                    const isSelected = selectedRole === role.id;
                    return (
                        <button
                            key={role.id}
                            type="button"
                            onClick={() => onSelectRole(role.id)}
                            className={`p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between space-y-3 cursor-pointer ${
                                isSelected
                                    ? 'bg-violet-600/10 border-violet-500 text-white shadow-lg shadow-violet-600/10'
                                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <Icon size={20} className={isSelected ? 'text-violet-400' : 'text-slate-500'} />
                                <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-colors ${
                                    isSelected ? 'border-violet-500 bg-violet-600' : 'border-slate-700'
                                }`}>
                                    {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                                </div>
                            </div>
                            <div>
                                <p className="text-xs font-black uppercase tracking-wide">{role.label}</p>
                                <p className="text-[10px] text-slate-500 font-medium leading-snug mt-1">{role.desc}</p>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}