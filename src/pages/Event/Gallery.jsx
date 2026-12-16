// Gallery.jsx

const VISUELS = [
    '/img/photos/portfolio-1.jpg',
    '/img/photos/portfolio-2.jpg',
    '/img/photos/portfolio-6.jpg',
];

function Gallery({ photos = [] }) {
    if (!photos.length) return null;

    return (
        <section aria-labelledby="event-galerie" className="space-y-4">
            <div className="flex items-center gap-3 border-t border-[var(--st-line)] pt-6">
                <h2 id="event-galerie" className="st-kicker text-[var(--st-terra)]">
                    Éditions précédentes
                </h2>
                <span className="st-num text-[var(--st-muted)]">
                    {String(photos.length).padStart(2, '0')}
                </span>
            </div>

            <div className="st-rail flex snap-x gap-3 overflow-x-auto sm:grid sm:grid-cols-3 sm:overflow-visible">
                {photos.map((item, i) => (
                    <div
                        key={item}
                        className="st-zoom aspect-[4/3] w-2/3 shrink-0 snap-start overflow-hidden rounded-[1.25rem] bg-[var(--st-clay)] sm:w-auto"
                    >
                        <img
                            src={VISUELS[i % VISUELS.length]}
                            alt=""
                            loading="lazy"
                            className="size-full object-cover"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Gallery;
