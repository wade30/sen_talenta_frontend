import { HiOutlineMail, HiOutlineClipboardCheck } from 'react-icons/hi';

export default function Contact({ talent }) {
    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="space-y-1">
                <span className="text-[11px] font-bold text-blue-700 tracking-wide bg-blue-50 px-2 py-0.5 rounded">
                    Collaboration
                </span>
                <h3 className="text-slate-900 font-bold text-base tracking-tight pt-1">
                    Recruter ce Talent
                </h3>
            </div>

            <p className="text-slate-500 text-xs font-medium leading-relaxed">
                Vous portez une initiative culturelle ou une entreprise nécessitant des compétences en direction artistique ? Contactez directement {talent.name}.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div className="space-y-1">
                    <label className="text-[11px] font-bold tracking-wide text-slate-400 block">Votre Message</label>
                    <textarea
                        rows="3"
                        placeholder="Décrivez brièvement les contours de votre proposition..."
                        className="w-full bg-slate-50 border border-slate-200 focus:border-blue-700 focus:bg-white text-xs font-medium p-3 rounded-xl outline-none transition-all text-slate-900 placeholder-slate-400 resize-none"
                    />
                </div>

                <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold tracking-wide text-[11px] py-3.5 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md">
                    <HiOutlineMail size={14} /> Envoyer une proposition
                </button>
            </form>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-slate-400 text-[11px] font-bold tracking-wide text-center">
                <HiOutlineClipboardCheck size={14} className="text-emerald-600" /> Profil certifié par l'incubateur TALENTA
            </div>
        </div>
    );
}