// SuccessStories.jsx
import { HiOutlineSparkles } from 'react-icons/hi';

export function SuccessStories({ stories = [] }) {
    return (
        <section aria-labelledby="communaute-reussites" className="space-y-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-5">
                    <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
                        <HiOutlineSparkles size={14} aria-hidden="true" />
                        Témoignages
                    </p>
                    <h2
                        id="communaute-reussites"
                        className="mt-4 font-display text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-[1] tracking-[-0.03em] text-[var(--st-ink)]"
                    >
                        Histoires de{' '}
                        <span className="italic text-[var(--st-terra)]">réussite</span>.
                    </h2>
                </div>
                <p className="max-w-md text-[13px] leading-relaxed text-[var(--st-muted)] lg:col-span-6 lg:col-start-7">
                    Inspirations et trajectoires nées au sein du réseau, racontées par ceux
                    qui les ont vécues.
                </p>
            </div>

            <div className="space-y-4">
                {stories.map((story, i) => (
                    <article
                        key={story.id}
                        className="relative overflow-hidden rounded-[var(--st-radius)] bg-[var(--st-forest)] px-6 py-9 text-[var(--st-on-forest)] sm:px-10 sm:py-11"
                    >
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-10 -top-14 font-display text-[14rem] leading-none text-white/5"
                        >
                            “
                        </span>

                        <div className="relative max-w-3xl">
                            <p className="st-kicker text-[var(--st-sun)]">
                                Témoignage {String(i + 1).padStart(2, '0')} — par {story.author}
                            </p>

                            <h3 className="mt-4 font-display text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                                {story.title}
                            </h3>

                            <p className="mt-4 max-w-[58ch] text-[14px] leading-[1.75] text-[#fbf6e9]/75">
                                {story.description}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default SuccessStories;
