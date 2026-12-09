import { Link } from 'react-router-dom';
import { HiOutlineUserGroup, HiOutlineArrowRight } from 'react-icons/hi';

export default function CTA() {
    return (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-blue-600 to-sky-500 p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-blue-600/20 border border-blue-400/30">

                {/* Effet visuel d'arrière-plan */}
                <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

                {/* En-tête et Description */}
                <div className="space-y-3 text-center md:text-left max-w-2xl z-10">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-white bg-white/15 backdrop-blur-md px-3 py-1 rounded-md border border-white/20">
                        <HiOutlineUserGroup size={14} />
                        Réseau d'Experts
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                        Vous êtes un expert ou un Coach ?
                    </h2>
                    <p className="text-xs sm:text-sm font-medium text-blue-50/90 leading-relaxed">
                        Rejoignez le réseau de mentors TALENTA et accompagnez la nouvelle génération de talents créatifs africains dans leur structuration et passage à l'échelle.
                    </p>
                </div>

                {/* Bouton d'action */}
                <Link
                    to="/contact"
                    className="group z-10 inline-flex items-center gap-2.5 bg-white hover:bg-slate-900 text-slate-950 hover:text-white font-bold text-xs tracking-wide px-7 py-4 rounded-2xl transition-all duration-300 whitespace-nowrap shadow-xl hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
                >
                    <span>Devenir Mentor</span>
                    <HiOutlineArrowRight size={14} className="text-blue-600 group-hover:text-sky-400 group-hover:translate-x-1 transition-all" />
                </Link>

            </div>
        </section>
    );
}