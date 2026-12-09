import  { useState } from 'react';
import { FaGlobe, FaLinkedin, FaInstagram, FaYoutube, FaVimeo } from 'react-icons/fa';

export default function SocialLinks() {
    const [links, setLinks] = useState({
        website: 'https://awan-films.africa',
        linkedin: 'https://linkedin.com/in/awan-direct',
        instagram: 'https://instagram.com/awan_cinema',
        youtube: '',
        vimeo: ''
    });

    return (
        <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4">
                <h2 className="text-sm font-black uppercase text-white">Liens & Réseaux Professionnels</h2>
                <p className="text-[11px] text-slate-400 font-medium">Liez vos comptes externes pour renforcer votre crédibilité.</p>
            </div>

            <div className="space-y-4">
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Site Web / Portfolio</label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                            <FaGlobe size={16} />
                        </span>
                        <input
                            type="url"
                            value={links.website}
                            onChange={(e) => setLinks({ ...links, website: e.target.value })}
                            placeholder="https://votre-site.com"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-medium transition-all"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">LinkedIn</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                                <FaLinkedin size={16} />
                            </span>
                            <input
                                type="url"
                                value={links.linkedin}
                                onChange={(e) => setLinks({ ...links, linkedin: e.target.value })}
                                placeholder="https://linkedin.com/in/..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-medium transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Instagram</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                                <FaInstagram size={16} />
                            </span>
                            <input
                                type="url"
                                value={links.instagram}
                                onChange={(e) => setLinks({ ...links, instagram: e.target.value })}
                                placeholder="https://instagram.com/..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-medium transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">YouTube</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                                <FaYoutube size={16} />
                            </span>
                            <input
                                type="url"
                                value={links.youtube}
                                onChange={(e) => setLinks({ ...links, youtube: e.target.value })}
                                placeholder="https://youtube.com/c/..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-medium transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-slate-300">Vimeo</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                                <FaVimeo size={16} />
                            </span>
                            <input
                                type="url"
                                value={links.vimeo}
                                onChange={(e) => setLinks({ ...links, vimeo: e.target.value })}
                                placeholder="https://vimeo.com/..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-medium transition-all"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <button
                type="button"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase px-6 py-3 rounded-xl transition-all shadow-md shadow-amber-500/10 mt-4"
            >
                Mettre à jour les liens
            </button>
        </div>
    );
}