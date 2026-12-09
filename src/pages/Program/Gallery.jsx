
export default function Gallery() {
    const images = [1, 2, 3];

    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white">Immersion & Ateliers</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {images.map((item) => (
                    <div key={item} className="h-40 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-xs text-slate-600 font-bold ">
                        Aperçu Atelier #{item}
                    </div>
                ))}
            </div>
        </section>
    );
}