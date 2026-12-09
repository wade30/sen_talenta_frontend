// SuccessStories.jsx
import { HiOutlineSparkles } from 'react-icons/hi';

export function SuccessStories({ stories = [] }) {
    return (
        <section className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <HiOutlineSparkles className="text-amber-500" size={24} /> Histoires de Succès
                </h2>
                <p className="text-xs text-slate-400 font-medium">Inspirations et réussites nées au sein de notre réseau</p>
            </div>

            <div className="space-y-4">
                {stories.map((story) => (
                    <div key={story.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
                        <span className="text-[11px] font-bold text-amber-500 tracking-wide">Témoignage — Par {story.author}</span>
                        <h3 className="text-lg font-bold text-white">{story.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">{story.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default SuccessStories;