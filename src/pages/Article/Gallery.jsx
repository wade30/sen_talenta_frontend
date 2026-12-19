// Gallery.jsx

const VISUELS = [
    { src: '/img/photos/img4.jpeg', legende: 'Musiciens à Dakar' },
    { src: '/img/photos/cours-musique.jpg', legende: 'Poste de mixage en studio' },
];

function Gallery({ photos = [] }) {
    if (!photos.length) return null;

    return (
        <section aria-labelledby="article-illustrations" className="space-y-4">
            <div className="flex items-center gap-3 border-t border-[var(--st-line)] pt-6">
                <h3 id="article-illustrations" className="st-kicker text-[var(--st-muted)]">
                    Illustrations
                </h3>
                <span className="st-num text-[var(--st-muted)]">
                    {String(photos.length).padStart(2, '0')}
                </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                {photos.map((idx, i) => {
                    const visuel = VISUELS[i % VISUELS.length];
                    return (
                        <figure key={idx} className="space-y-2">
                            <div className="st-zoom aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-[var(--st-clay)]">
                                <img
                                    src={visuel.src}
                                    alt={visuel.legende}
                                    loading="lazy"
                                    className="size-full object-cover"
                                />
                            </div>
                            <figcaption className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--st-muted)]">
                                {visuel.legende}
                            </figcaption>
                        </figure>
                    );
                })}
            </div>
        </section>
    );
}

export default Gallery;
