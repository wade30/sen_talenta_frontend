// Gallery.jsx

function Gallery({ photos = [] }) {
    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white">Aperçu & Éditions Précédentes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {photos.map((item) => (
                    <div key={item} className="h-36 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-xs text-slate-600 font-bold ">
                        Photo #{item}
                    </div>
                ))}
            </div>
        </section>
    );
}


export default Gallery;