
// Lessons.jsx
import { HiOutlinePlay, HiOutlineLockClosed } from 'react-icons/hi';

function Lessons({ list = [] }) {
    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white">Programme de la Formation</h2>
            <div className="space-y-3">
                {list.map((lesson) => (
                    <div key={lesson.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-xs font-bold text-amber-500">
                                {lesson.id}
                            </span>
                            <div>
                                <h3 className="text-xs font-bold text-white ">{lesson.title}</h3>
                                <span className="text-[11px] text-slate-500 font-bold">{lesson.duration}</span>
                            </div>
                        </div>
                        {lesson.freePreview ? (
                            <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg">
                                <HiOutlinePlay size={12} /> Extrait Gratuit
                            </span>
                        ) : (
                            <span className="text-slate-600">
                                <HiOutlineLockClosed size={16} />
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Lessons;