import { Link } from 'react-router-dom';
import { HiOutlineArrowRight, HiOutlineSupport } from 'react-icons/hi';

export default function ContactSupport() {
    return (
        <section className="relative overflow-hidden rounded-[var(--st-radius)] bg-[var(--st-forest)] px-6 py-9 text-[var(--st-on-forest)] sm:px-9">
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-16 size-52 rounded-full border border-white/10"
            />

            <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/20 text-[var(--st-sun)]">
                        <HiOutlineSupport size={22} aria-hidden="true" />
                    </span>

                    <div>
                        <p className="st-kicker text-[var(--st-sun)]">Support humain</p>
                        <h3 className="mt-2 font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.02em]">
                            Vous ne trouvez pas votre réponse ?
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[#fbf6e9]/70">
                            Notre équipe vous répond sous 24 heures ouvrées.
                        </p>
                    </div>
                </div>

                <Link to="/contact" className="st-btn st-btn--sun shrink-0">
                    Contacter le support
                    <HiOutlineArrowRight size={15} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
