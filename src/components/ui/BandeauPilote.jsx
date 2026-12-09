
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
            className={`flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100 ${className}`}
        >
            <HiOutlineShieldCheck
                size={20}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
            />

            <p>{MODE_PILOTE_MESSAGE}</p>
        </div>
    );
}
