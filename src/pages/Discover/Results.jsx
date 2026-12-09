import React from 'react';
import { HiOutlineArrowRight, HiOutlineSparkles } from 'react-icons/hi';
import { Link } from 'react-router-dom';

// MOCK DATA Hybride (Projets, Talents, Campagnes)
const MOCK_RESULTS = [
    { id: 'r1', type: 'project', title: "Dakar Fashion Tech Hub", sub: "Par Awa Diop", desc: "Unité de confection éco-responsable et modélisation 3D.", label: "Mode", status: "Incubé", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&auto=format&fit=crop&q=80" },
    { id: 'r2', type: 'talent', title: "Malick Fall", sub: "Dakar, Sénégal", desc: "Directeur Artistique spécialisé en design géométrique et identités visuelles culturelles.", label: "Design", status: "Expert", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80" },
    { id: 'r3', type: 'campaign', title: "Tournée Internationale Xalass", sub: "Crowdfunding Éthique", desc: "Campagne de levée de fonds pour la diffusion de l'album à l'échelle européenne.", label: "Musique", status: "75% Financé", img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80" }
];

export default function Results({ query, filters, page }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_RESULTS.map((item) => (
                <div
                    key={item.id}
                    className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                    <div className="relative aspect-video w-full bg-slate-50">
                        <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-900 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded shadow-sm">
                            {item.label}
                        </span>
                        {item.status === "Incubé" && (
                            <span className="absolute top-3 right-3 bg-blue-700 text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded shadow-sm flex items-center gap-0.5">
                                <HiOutlineSparkles size={10} /> {item.status}
                            </span>
                        )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-1">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.sub}</span>
                            <h3 className="text-slate-900 font-black text-sm uppercase tracking-tight">{item.title}</h3>
                            <p className="text-slate-500 text-xs font-medium leading-relaxed line-clamp-2">{item.desc}</p>
                        </div>

                        <div className="pt-2 border-t border-slate-50 flex items-center justify-between">
                            <span className="text-[9px] font-black uppercase tracking-widest text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                                {item.type}
                            </span>
                            <Link
                                to={item.type === 'talent' ? `/talents/${item.id}` : `/projects/${item.id}`}
                                className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-blue-700 uppercase tracking-wider transition-colors"
                            >
                                Voir
                                <HiOutlineArrowRight size={14} />
                            </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}