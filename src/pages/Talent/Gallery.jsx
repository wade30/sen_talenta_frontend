
const PHOTOS = [
    { src: '/img/photos/portfolio-2.jpg', alt: 'Extrait de portfolio' },
    { src: '/img/photos/portfolio-4.jpg', alt: 'Extrait de portfolio' },
    { src: '/img/photos/portfolio-6.jpg', alt: 'Extrait de portfolio' },
];

export default function Gallery() {
    return (
        <section className="rounded-[1.75rem] bg-[var(--st-card)] p-6 ring-1 ring-[var(--st-line)] sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--st-line)] pb-4">
                <h2 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--st-ink)]">
                    Galerie
                </h2>
                <span className="st-kicker shrink-0 text-[var(--st-muted)]">Images</span>
            </div>

            <div className="st-rail mt-5 flex snap-x gap-2 overflow-x-auto sm:grid sm:grid-cols-3 sm:overflow-visible">
                {PHOTOS.map((photo) => (
                    <div
                        key={photo.src}
                        className="st-zoom aspect-square w-2/3 shrink-0 snap-start overflow-hidden rounded-[1rem] bg-[var(--st-clay)] sm:w-auto"
                    >
                        <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className="size-full object-cover"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}
