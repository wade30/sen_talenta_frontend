// Reviews.jsx
import { HiStar } from 'react-icons/hi';

function Reviews({ reviews = [], rating }) {
    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <HiStar className="text-amber-500" size={20} /> Avis des Apprenants ({rating})
            </h2>
            <div className="space-y-3">
                {reviews.map((rev) => (
                    <div key={rev.id} className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl space-y-1">
                        <div className="flex justify-between items-center text-xs font-bold text-white">
                            <span>{rev.user}</span>
                            <span className="text-amber-500 font-bold flex items-center gap-1">★ {rev.rating}</span>
                        </div>
                        <p className="text-xs text-slate-400">{rev.comment}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}


export default Reviews;