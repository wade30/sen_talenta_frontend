
import { FEATURES, MODE_PILOTE_MESSAGE } from "@/config/features.js";
import { HiOutlineShieldCheck } from "react-icons/hi";

/**
 * Affiche un avertissement tant que la collecte réelle
 * n'est pas autorisée dans le cadre du mode pilote.
 */
export default function BandeauPilote({ className = "" }) {
    if (FEATURES.collecteReelle) {
        return null;
    }

    return (
        <div
            role="note"
            className={`flex items-start gap-3 rounded-2xl border border-[var(--st-line)] bg-[var(--st-sun-soft)] p-4 text-[13px] leading-relaxed text-[var(--st-ink)] ${className}`}
        >
            <HiOutlineShieldCheck
                size={19}
                className="mt-0.5 shrink-0 text-[var(--st-terra)]"
                aria-hidden="true"
            />

            <p>{MODE_PILOTE_MESSAGE}</p>
        </div>
    );
}
