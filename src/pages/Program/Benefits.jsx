import { HiOutlineSparkles } from 'react-icons/hi';

export default function Benefits() {
    const benefits = [
        "Accès prioritaire aux investisseurs de la plateforme TALENTA",
        "Certification reconnue dans l'écosystème EdTech NAATANGUE IN",
        "Coaching individuel hebdomadaire",
        "Accès au réseau d'alumni et opportunités de coproduction"
    ];

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-xs font-bold text-amber-500 tracking-wide flex items-center gap-1.5">
                <HiOutlineSparkles size={16} /> Avantages inclus
            </h3>
            <ul className="space-y-2.5">
                {benefits.map((b, i) => (
                    <li key={i} className="text-xs text-slate-300 font-medium flex items-start gap-2">
                        <span className="text-amber-500 font-bold">•</span> {b}
                    </li>
                ))}
            </ul>
        </div>
    );
}