import React from 'react';
import { HiOutlineBell, HiOutlineChevronRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';

export default function Notifications() {
    const list = [
        {
            id: 1,
            title: 'Session Mentorat demain',
            time: '10:00 GMT',
            urgent: true
        },
        {
            id: 2,
            title: 'Paiement reçu : 150.000 XOF',
            time: 'Hier',
            urgent: false
        },
        {
            id: 3,
            title: 'Atelier "Droit d\'auteur" ouvert',
            time: 'Il y a 3 jours',
            urgent: false
        }
    ];

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-2">
                    <HiOutlineBell className="text-amber-500" size={18} />
                    <h2 className="text-sm font-black uppercase text-white">Alertes</h2>
                </div>
                <Link
                    to="/dashboard/notifications"
                    className="text-[10px] font-black uppercase text-amber-500 hover:underline flex items-center gap-1"
                >
                    Voir tout <HiOutlineChevronRight size={12} />
                </Link>
            </div>

            <div className="space-y-3">
                {list.map((item) => (
                    <div
                        key={item.id}
                        className="bg-slate-950 border border-slate-800/80 p-3.5 rounded-2xl space-y-1 flex justify-between items-center"
                    >
                        <div>
                            <p className="text-xs font-bold uppercase text-white">{item.title}</p>
                            <p className="text-[10px] text-slate-500 font-mono">{item.time}</p>
                        </div>
                        {item.urgent && (
                            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}