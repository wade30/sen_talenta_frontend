import  { useState } from 'react';
import { HiOutlineShare, HiOutlineCheck, HiOutlineDocumentDuplicate } from 'react-icons/hi';

export default function Share({ url }) {
    const [copied, setCopied] = useState(false);

    const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

    const handleCopy = () => {
        if (shareUrl) {
            navigator.clipboard.writeText(shareUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-xs font-bold text-amber-500 tracking-wide flex items-center gap-2">
                <HiOutlineShare size={18} /> Partager cet article
            </h3>

            <p className="text-xs text-slate-400 font-medium leading-relaxed">
                Faites circuler cette analyse auprès de votre réseau professionnel et de vos collaborateurs.
            </p>

            <button
                onClick={handleCopy}
                className="w-full bg-slate-950 border border-slate-800 hover:border-amber-500/50 text-white font-bold text-xs py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 group"
            >
                {copied ? (
                    <>
                        <HiOutlineCheck size={16} className="text-emerald-400" />
                        <span className="text-emerald-400">Lien copié dans le presse-papier !</span>
                    </>
                ) : (
                    <>
                        <HiOutlineDocumentDuplicate size={16} className="text-amber-500 group-hover:scale-110 transition-transform" />
                        <span>Copier le lien de l'article</span>
                    </>
                )}
            </button>
        </div>
    );
}