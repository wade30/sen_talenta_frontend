import { HiOutlineInformationCircle } from 'react-icons/hi';

export default function Overview({ data }) {
    return (
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <HiOutlineInformationCircle className="text-amber-500" size={20} /> À propos du programme
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
                {data}
            </p>
        </section>
    );
}