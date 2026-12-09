/** En-tête sombre des pages catalogue : photo qui s'efface à droite + bande wax. */
export default function BandeauPage({ titre, texte, image, children }) {
    return (
        <header className="relative overflow-hidden bg-slate-950 text-white">
            {image && <img src={image} alt="" className="photo-fondu absolute inset-y-0 right-0 hidden h-full w-3/5 object-cover md:block" />}
            <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                <h1 className="font-display text-4xl font-extrabold sm:text-5xl">{titre}</h1>
                <p className="mt-3 max-w-2xl text-lg text-slate-200">{texte}</p>
                {children}
            </div>
            <div className="bande-wax relative" aria-hidden="true" />
        </header>
    );
}
