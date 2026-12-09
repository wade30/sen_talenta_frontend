import { HiOutlineLocationMarker, HiOutlineBriefcase } from 'react-icons/hi';

export default function Hero({ talent }) {
    return (
        <section className="w-full bg-white border-b border-slate-200 py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">

                {/* Avatar */}
                <div className="w-24 h-24 rounded-2xl bg-slate-100 overflow-hidden border border-slate-100 flex-shrink-0 shadow-sm">
                    <img src={talent.avatar} alt={talent.name} className="w-full h-full object-cover" />
                </div>

                {/* Métadonnées Identitaires */}
                <div className="text-center sm:text-left space-y-2 flex-1">
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2">
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                            {talent.name}
                        </h1>
                        <span className="bg-emerald-50 text-emerald-700 text-[11px] font-bold tracking-wide px-2.5 py-0.5 rounded-md">
                            {talent.availability}
                        </span>
                    </div>
                    <p className="text-slate-600 text-sm font-semibold max-w-xl leading-tight">
                        {talent.role}
                    </p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1 pt-1 text-[11px] font-bold tracking-wide text-slate-400">
                        <span className="inline-flex items-center gap-1">
                            <HiOutlineLocationMarker size={13} className="text-blue-600" /> {talent.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <HiOutlineBriefcase size={13} className="text-slate-400" /> 6 Ans d'expérience
                        </span>
                    </div>
                </div>

            </div>
        </section>
    );
}