import { FcGoogle } from 'react-icons/fc';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const FOURNISSEURS = [
    { id: 'Google', icone: FcGoogle, couleur: '' },
    { id: 'LinkedIn', icone: FaLinkedin, couleur: 'text-[#0A66C2]' },
    { id: 'GitHub', icone: FaGithub, couleur: 'text-[var(--st-ink)]' },
];

export default function SocialLogin() {
    const handleSocialAuth = (provider) => {
        console.log(`Authentification via ${provider}`);
    };

    return (
        <div className="mt-7 grid grid-cols-3 gap-2">
            {FOURNISSEURS.map(({ id, icone: Icone, couleur }) => (
                <button
                    key={id}
                    type="button"
                    onClick={() => handleSocialAuth(id)}
                    className="flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--st-line)] bg-[var(--st-card)] px-3 text-[12.5px] font-semibold text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)]"
                >
                    <Icone size={16} aria-hidden="true" className={couleur} />
                    <span className="truncate">{id}</span>
                </button>
            ))}
        </div>
    );
}
