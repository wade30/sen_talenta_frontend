import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function SocialLogin() {
    const handleSocialAuth = (provider) => {
        console.log(`Authentification via ${provider}`);
    };

    return (
        /* Passage à une grille à 1 colonne sur très petit écran, et 3 colonnes à partir de sm (640px) */
        <div className="grid grid-cols-1 xs:grid-cols-3 gap-2 font-sans antialiased">
            <button
                type="button"
                onClick={() => handleSocialAuth('Google')}
                className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 hover:border-violet-500/50 py-2.5 px-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition-all cursor-pointer whitespace-nowrap"
            >
                <FcGoogle size={18} className="shrink-0" />
                <span className="truncate">Google</span>
            </button>

            <button
                type="button"
                onClick={() => handleSocialAuth('LinkedIn')}
                className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 hover:border-violet-500/50 py-2.5 px-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition-all cursor-pointer whitespace-nowrap"
            >
                <FaLinkedin size={18} className="text-[#0A66C2] shrink-0" />
                <span className="truncate">LinkedIn</span>
            </button>

            <button
                type="button"
                onClick={() => handleSocialAuth('GitHub')}
                className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 hover:border-violet-500/50 py-2.5 px-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition-all cursor-pointer whitespace-nowrap"
            >
                <FaGithub size={18} className="text-white shrink-0" />
                <span className="truncate">GitHub</span>
            </button>
        </div>
    );
}