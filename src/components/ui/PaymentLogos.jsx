import { CARTES, PROVIDERS } from '@/config/payments.js';

const MOYENS = [...PROVIDERS, ...CARTES];

export default function PaymentLogos({ moyens = MOYENS, className = '' }) {
    return (
        <ul aria-label="Moyens de paiement" className={`grid w-fit grid-cols-[repeat(3,auto)] gap-2 sm:flex sm:flex-wrap ${className}`}>
            {moyens.map(({ label, icone }) => (
                <li key={label} className="grid h-12 w-[4.75rem] place-items-center rounded-md border border-[#d3d8d5] bg-white px-1">
                    <img src={icone} alt={label} width="62" height="42" className="h-[2.625rem] w-[3.875rem] object-contain" loading="lazy" decoding="async" />
                </li>
            ))}
        </ul>
    );
}
