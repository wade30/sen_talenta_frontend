import { HiOutlineMail, HiOutlineClipboardCheck } from 'react-icons/hi';

export default function Contact({ talent }) {
    return (
        <section
            id="contact-talent"
            aria-labelledby="contact-talent-titre"
            className="scroll-mt-24 rounded-[1.75rem] bg-[var(--st-forest)] p-6 text-[var(--st-on-forest)] sm:p-7"
        >
            <p className="st-kicker text-[var(--st-sun)]">Collaboration</p>

            <h2
                id="contact-talent-titre"
                className="mt-3 font-display text-[1.6rem] font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--st-on-forest)]"
            >
                Recruter ce talent
            </h2>

            <p className="mt-3 text-[13px] leading-relaxed text-[#fbf6e9]/70">
                Vous portez une initiative culturelle ou une entreprise qui a
                besoin de ses compétences ? Écrivez directement à {talent.name}.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="mt-6 space-y-4">
                <div>
                    <label
                        htmlFor="message-talent"
                        className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#fbf6e9]/55"
                    >
                        Votre message
                    </label>
                    <textarea
                        id="message-talent"
                        rows="4"
                        placeholder="Décrivez brièvement les contours de votre proposition…"
                        className="mt-2 w-full resize-none rounded-[1rem] border border-white/15 bg-white/5 p-3.5 text-[13px] leading-relaxed text-[#fbf6e9] outline-none transition-colors placeholder:text-[#fbf6e9]/35 focus:border-[var(--st-sun)]/60 focus:bg-white/10"
                    />
                </div>

                <button type="submit" className="st-btn st-btn--sun w-full">
                    <HiOutlineMail size={16} aria-hidden="true" />
                    Envoyer une proposition
                </button>
            </form>

            <div className="mt-5 flex items-center justify-center gap-2 border-t border-white/10 pt-4 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-[#fbf6e9]/55">
                <HiOutlineClipboardCheck
                    size={14}
                    className="shrink-0 text-[var(--st-sun)]"
                    aria-hidden="true"
                />
                Profil certifié par l’incubateur TALENTA
            </div>
        </section>
    );
}
