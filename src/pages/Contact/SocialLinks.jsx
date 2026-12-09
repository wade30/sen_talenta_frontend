// SocialLinks.jsx
import { FaLinkedinIn, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

function SocialLinks() {
    const socials = [
        { name: 'LinkedIn', icon: FaLinkedinIn, href: '#' },
        { name: 'Twitter', icon: FaTwitter, href: '#' },
        { name: 'Instagram', icon: FaInstagram, href: '#' },
        { name: 'YouTube', icon: FaYoutube, href: '#' }
    ];

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-xs font-bold text-slate-400 tracking-wide">Suivez TALENTA</h3>
            <div className="flex items-center gap-3">
                {socials.map((s, idx) => {
                    const Icon = s.icon;
                    return (
                        <a
                            key={idx}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-500 hover:border-amber-500/50 transition-all"
                            aria-label={s.name}
                        >
                            <Icon size={16} />
                        </a>
                    );
                })}
            </div>
        </div>
    );
}

export default SocialLinks;