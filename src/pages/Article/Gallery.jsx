// Gallery.jsx

function Gallery({ photos = [] }) {
    if (!photos.length) return null;

    return (
        <section className="space-y-4">
            <h3 className="text-xs font-bold text-slate-500 tracking-wide">Illustrations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {photos.map((idx) => (
                    <div key={idx} className="h-48 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-xs text-slate-600 font-bold ">
                        Visuel Article #{idx}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Gallery;