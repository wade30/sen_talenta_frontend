// Enroll.jsx

function Enroll({ course }) {
 return (
 <div className="bg-[var(--st-forest)] border border-[var(--st-line)] rounded-2xl p-6 space-y-6">
 <div className="space-y-1">
 <span className="text-[11px] font-bold text-[var(--st-muted)]">Tarif de la formation</span>
 <div className="text-3xl font-bold text-white ">{course.price}</div>
 </div>

 <button className="w-full bg-[var(--st-sun)] hover:bg-amber-600 text-[var(--st-ink)] font-bold py-4 rounded-2xl text-xs transition-all shadow-lg shadow-amber-500/10">
 S'inscrire maintenant
 </button>

 <ul className="text-xs text-[var(--st-muted)] space-y-2.5 pt-2 border-t border-[var(--st-line)]">
 <li className="flex items-center gap-2"><span className="text-[var(--st-terra)] font-bold">•</span> Accès illimité 24/7</li>
 <li className="flex items-center gap-2"><span className="text-[var(--st-terra)] font-bold">•</span> Certificat de fin de formation</li>
 <li className="flex items-center gap-2"><span className="text-[var(--st-terra)] font-bold">•</span> Support et ressources téléchargeables</li>
 </ul>
 </div>
 );
}

export default Enroll;