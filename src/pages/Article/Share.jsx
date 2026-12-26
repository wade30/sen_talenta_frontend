import { useState } from 'react';
import {
    HiOutlineCheck,
    HiOutlineDocumentDuplicate,
    HiOutlineShare,
} from 'react-icons/hi';

const RESEAUX = [
    {
        label: 'WhatsApp',
        href: (url, titre) => `https://wa.me/?text=${encodeURIComponent(`${titre} — ${url}`)}`,
    },
    {
        label: 'LinkedIn',
        href: (url) =>
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
        label: 'X',
        href: (url, titre) =>
            `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(titre)}`,
    },
];

export default function Share({ title, url }) {
    const [copied, setCopied] = useState(false);

    const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

    const handleCopy = () => {
        if (shareUrl) {
            navigator.clipboard.writeText(shareUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="rounded-[1.5rem] bg-[var(--st-forest)] p-6 text-[var(--st-on-forest)]">
            <h3 className="st-kicker flex items-center gap-2 text-[var(--st-sun)]">
                <HiOutlineShare size={16} aria-hidden="true" />
                Partager
            </h3>

            <p className="mt-3 text-[13px] leading-relaxed text-[#fbf6e9]/70">
                Faites circuler cette analyse auprès de votre réseau professionnel.
            </p>

            <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                className="st-btn st-btn--sun st-btn--sm mt-5 w-full"
            >
                {copied ? (
                    <>
                        <HiOutlineCheck size={15} aria-hidden="true" />
                        Lien copié
                    </>
                ) : (
                    <>
                        <HiOutlineDocumentDuplicate size={15} aria-hidden="true" />
                        Copier le lien
                    </>
                )}
            </button>

            <ul className="mt-4 space-y-2 border-t border-white/15 pt-4">
                {RESEAUX.map((reseau) => (
                    <li key={reseau.label}>
                        <a
                            href={reseau.href(shareUrl, title)}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="flex items-center justify-between gap-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#fbf6e9]/70 transition-colors hover:text-[var(--st-sun)]"
                        >
                            {reseau.label}
                            <span aria-hidden="true">↗</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
