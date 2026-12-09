// Description.jsx
import { HiOutlineDocumentText } from 'react-icons/hi';

function Description({ text }) {
    return (
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <HiOutlineDocumentText className="text-amber-500" size={20} /> Description de l'opportunité
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">{text}</p>
        </section>
    );
}

export default Description;