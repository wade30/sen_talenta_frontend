import { useState, useEffect, useRef } from 'react';
import { HiOutlineGlobe, HiCheck } from 'react-icons/hi';

export default function LanguageSwitcher() {
    const [lang, setLang] = useState('FR');
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const languages = [
        { code: 'FR', label: 'Français' },
        { code: 'EN', label: 'English' },
        { code: 'WO', label: 'Wolof' },
    ];

    // Gestion du clic à l'extérieur et de la touche Échap
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <div className="relative shrink-0 font-sans antialiased" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="true"
                className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500"
                title="Changer de langue"
            >
                <HiOutlineGlobe size={16} className={`transition-colors ${isOpen ? 'text-violet-600 dark:text-violet-400' : 'text-slate-400 dark:text-slate-500'}`} />
                <span>{lang}</span>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xl shadow-violet-950/5 dark:shadow-black/40 py-1.5 z-50 animate-mega-menu">
                    <div className="px-3 py-1 mb-1 border-b border-slate-100 dark:border-slate-800/60">
                        <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                            Langue / Language
                        </span>
                    </div>

                    {languages.map((l) => {
                        const isSelected = lang === l.code;
                        return (
                            <button
                                key={l.code}
                                type="button"
                                onClick={() => {
                                    setLang(l.code);
                                    setIsOpen(false);
                                }}
                                className={`w-full text-left px-3 py-2 text-xs font-bold tracking-tight flex items-center justify-between transition-colors cursor-pointer ${
                                    isSelected
                                        ? 'text-violet-600 dark:text-violet-400 bg-violet-50/80 dark:bg-violet-950/50'
                                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                                }`}
                            >
                                <span>{l.label}</span>
                                {isSelected && <HiCheck size={16} className="text-violet-600 dark:text-violet-400 shrink-0" />}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}