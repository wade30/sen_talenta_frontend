// JoinCommunity.jsx
import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

function JoinCommunity() {
    return (
        <section className="relative overflow-hidden rounded-[var(--st-radius)] bg-[var(--st-sun)] px-6 py-10 text-[#14231c] sm:px-10 sm:py-12">
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full border border-[#14231c]/15"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-8 size-40 rounded-full border border-[#14231c]/15"
            />

            <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-end">
                <div className="max-w-xl">
                    <p className="st-kicker text-[#14231c]/70">Rejoindre le réseau</p>
                    <h2 className="mt-3 font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-semibold leading-[0.99] tracking-[-0.03em]">
                        Prêt à développer vos projets{' '}
                        <span className="italic">créatifs</span> ?
                    </h2>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#14231c]/75">
                        Rejoignez des milliers de professionnels et bénéficiez de nos
                        opportunités de financement et de formation.
                    </p>
                </div>

                <Link to="/register" className="st-btn st-btn--forest shrink-0">
                    Rejoindre la communauté
                    <HiOutlineArrowRight size={16} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}

export default JoinCommunity;
