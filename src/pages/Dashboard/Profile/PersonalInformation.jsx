import React, { useState } from 'react';
import { HiOutlineBriefcase, HiOutlineBadgeCheck } from 'react-icons/hi';

export default function ProfessionalInformation() {
    const [domain, setDomain] = useState('Cinéma & Audiovisuel');
    const [skills, setSkills] = useState(['Réalisation', 'Scénario', 'Montage Video']);
    const [newSkill, setNewSkill] = useState('');

    const addSkill = (e) => {
        e.preventDefault();
        if (newSkill && !skills.includes(newSkill)) {
            setSkills([...skills, newSkill]);
            setNewSkill('');
        }
    };

    const removeSkill = (skillToRemove) => {
        setSkills(skills.filter((s) => s !== skillToRemove));
    };

    return (
        <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
                <h2 className="text-sm font-black uppercase text-white">Profil Professionnel & Compétences</h2>
                <p className="text-[11px] text-slate-400 font-medium">Définissez votre domaine d'expertise et vos compétences clés.</p>
            </div>

            <div className="space-y-4">
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Domaine principal</label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                            <HiOutlineBriefcase size={18} />
                        </span>
                        <select
                            value={domain}
                            onChange={(e) => setDomain(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-medium transition-all"
                        >
                            <option value="Cinéma & Audiovisuel">Cinéma & Audiovisuel</option>
                            <option value="Musique & Production">Musique & Production</option>
                            <option value="Arts Visuels & Design">Arts Visuels & Design</option>
                            <option value="Tech & Web3">Tech & Web3</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Compétences & Tags</label>
                    <form onSubmit={addSkill} className="flex gap-2">
                        <input
                            type="text"
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            placeholder="Ex: Direction Artistique..."
                            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-amber-500 font-medium"
                        />
                        <button
                            type="submit"
                            className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase transition-all"
                        >
                            Ajouter
                        </button>
                    </form>

                    <div className="flex flex-wrap gap-2 pt-2">
                        {skills.map((skill, idx) => (
                            <span
                                key={idx}
                                className="bg-amber-500/10 border border-amber-500/20 text-amber-500 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2"
                            >
                                <HiOutlineBadgeCheck size={14} />
                                {skill}
                                <button
                                    type="button"
                                    onClick={() => removeSkill(skill)}
                                    className="hover:text-red-400 font-mono text-xs ml-1"
                                >
                                    ×
                                </button>
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <button
                type="button"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase px-6 py-3 rounded-xl transition-all shadow-md shadow-amber-500/10 mt-4"
            >
                Enregistrer le parcours
            </button>
        </div>
    );
}