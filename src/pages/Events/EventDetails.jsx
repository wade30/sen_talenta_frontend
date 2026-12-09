import React from 'react';
import { HiOutlineX, HiOutlineCalendar, HiOutlineCollection, HiOutlineChevronRight } from 'react-icons/hi';

export default function EventDetails({ event, onClose }) {
    return (
        <div className="border border-slate-200 bg-white rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 relative animate-fadeIn">

            {/* Bouton de fermeture d'affichage */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors p-1 rounded-lg hover:bg-slate-50"
            >
                <HiOutlineX size={18} />
            </button>

            {/* Contexte et Titre */}
            <div className="space-y-1 pr-8">
                <span className="text-[9px] font-black text-blue-700 uppercase tracking-widest block">
                    {event.type} • Session d'Événement
                </span>
                <h2 className="text-slate-950 font-black text-lg uppercase tracking-tight">
                    {event.title}
                </h2>
            </div>

            {/* Informations synthétiques */}
            <div className="space-y-2">
                <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-400 inline-flex items-center gap-1.5">
                    <HiOutlineCalendar size={14} /> Description de la rencontre
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    {event.summary}
                </p>
            </div>

            {/* Chronologie / Déroulé de l'événement */}
            <div className="space-y-3">
                <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-400 inline-flex items-center gap-1.5">
                    <HiOutlineCollection size={14} /> Déroulement chronologique
                </h4>
                <div className="space-y-2">
                    {event.schedule.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                            <span className="text-blue-600 mt-0.5 flex-shrink-0">
                                <HiOutlineChevronRight size={14} />
                            </span>
                            <span>{item}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA d'enregistrement ou de réservation de place */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                    onClick={() => alert('Demande d’accès ou lien externe de l’événement enregistré.')}
                    className="inline-flex items-center justify-center bg-blue-700 hover:bg-blue-800 text-white font-black uppercase tracking-wider text-[10px] px-6 py-3.5 rounded-xl transition-all shadow-md shadow-blue-700/5"
                >
                    Réserver mon accès / M'inscrire
                </button>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider text-center sm:text-left">
                    {event.location} • Confirmez votre présence au plus tôt
                </span>
            </div>
        </div>
    );
}