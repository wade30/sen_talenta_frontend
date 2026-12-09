// Enroll.jsx

function Enroll({ course }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-500">Tarif de la formation</span>
                <div className="text-3xl font-bold text-white ">{course.price}</div>
            </div>

            <button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-4 rounded-2xl text-xs transition-all shadow-lg shadow-amber-500/10">
                S'inscrire maintenant
            </button>

            <ul className="text-xs text-slate-400 space-y-2.5 pt-2 border-t border-slate-800">
                <li className="flex items-center gap-2"><span className="text-amber-500 font-bold">•</span> Accès illimité 24/7</li>
                <li className="flex items-center gap-2"><span className="text-amber-500 font-bold">•</span> Certificat de fin de formation</li>
                <li className="flex items-center gap-2"><span className="text-amber-500 font-bold">•</span> Support et ressources téléchargeables</li>
            </ul>
        </div>
    );
}

export default Enroll;