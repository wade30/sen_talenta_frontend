import { useState } from 'react';

export default function Gallery({ project }) {
    // Liste d'images (utilise l'image du projet comme image principale par défaut)
    const images = project?.images || [
        project?.image || "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&auto=format&fit=crop&q=80",
    ];

    const [selectedImage, setSelectedImage] = useState(images[0]);

    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-4 shadow-xs space-y-4 transition-colors duration-300">
            {/* Média Principal */}
            <div className="w-full aspect-video bg-slate-100 dark:bg-slate-950 rounded-2xl overflow-hidden relative border border-slate-200/50 dark:border-slate-800/50">
                <img
                    src={selectedImage}
                    alt={project?.title || "Visualisation principale du projet"}
                    className="w-full h-full object-cover transition-all duration-300"
                />
            </div>

            {/* Miniatures */}
            <div className="grid grid-cols-3 gap-4">
                {images.slice(0, 2).map((img, idx) => (
                    <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedImage(img)}
                        className={`aspect-video bg-slate-50 dark:bg-slate-950 rounded-xl overflow-hidden border transition-all duration-200 cursor-pointer ${
                            selectedImage === img
                                ? 'border-blue-600 ring-2 ring-blue-600/20'
                                : 'border-slate-200/80 dark:border-slate-800 hover:border-blue-500/40'
                        }`}
                    >
                        <img
                            src={img}
                            alt={`Vue miniature ${idx + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </button>
                ))}

                {/* Bloc d'extension galerie */}
                <div className="aspect-video bg-slate-100 dark:bg-slate-950/60 rounded-xl border border-slate-200/80 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 font-extrabold text-[10px] uppercase tracking-wider">
                    + 4 Photos
                </div>
            </div>
        </div>
    );
}