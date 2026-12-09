// Description.jsx
import { HiOutlineInformationCircle } from 'react-icons/hi';

function Description({ text }) {
    return (
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <HiOutlineInformationCircle className="text-amber-500" size={20} /> À Propos de l'Événement
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">{text}</p>
        </section>
    );
}



export default Description;