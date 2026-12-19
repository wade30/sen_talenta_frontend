// SocialLinks.jsx
import { FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from 'react-icons/fa';

function SocialLinks() {
    const socials = [
        { name: 'LinkedIn', icon: FaLinkedinIn, href: '#' },
        { name: 'Twitter', icon: FaTwitter, href: '#' },
        { name: 'Instagram', icon: FaInstagram, href: '#' },
        { name: 'YouTube', icon: FaYoutube, href: '#' },
    ];

    return (
        <section className="rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)] p-6">
            <h3 className="st-kicker text-[var(--st-muted)]">Suivez TALENTA</h3>

            <div className="mt-4 flex items-center gap-2">
                {socials.map((s) => {
                    const Icon = s.icon;
                    return (
                        <a
                            key={s.name}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={s.name}
                            className="grid size-10 place-items-center rounded-full border border-[var(--st-line)] text-[var(--st-muted)] transition-colors hover:border-[var(--st-forest)] hover:text-[var(--st-forest)] dark:hover:text-[var(--st-sun)]"
                        >
                            <Icon size={15} aria-hidden="true" />
                        </a>
                    );
                })}
            </div>
        </section>
    );
}

export default SocialLinks;
