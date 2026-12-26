// Description.jsx
import { HiOutlineInformationCircle } from 'react-icons/hi';

function Description({ text }) {
    return (
        <section aria-labelledby="event-apropos" className="space-y-5">
            <div className="flex items-center gap-3 border-t border-[var(--st-line)] pt-6">
                <h2 id="event-apropos" className="st-kicker flex items-center gap-2 text-[var(--st-terra)]">
                    <HiOutlineInformationCircle size={16} aria-hidden="true" />
                    À propos de l’événement
                </h2>
            </div>

            <p className="max-w-[62ch] text-[15px] leading-[1.8] text-[var(--st-muted)]">
                {text}
            </p>
        </section>
    );
}

export default Description;
