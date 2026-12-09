import { useEffect, useState } from 'react';
import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi';

const CLE = 'talenta.theme';
export default function ThemeToggle() {
    const [sombre, setSombre] = useState(() => document.documentElement.classList.contains('dark'));
    useEffect(() => {
        document.documentElement.classList.toggle('dark', sombre);
        try { localStorage.setItem(CLE, sombre ? 'dark' : 'light'); } catch { /* mode privé */ }
    }, [sombre]);
    return (
        <button
            type="button" onClick={() => setSombre((v) => !v)} aria-pressed={sombre}
            aria-label={sombre ? 'Passer au thème clair' : 'Passer au thème sombre'}
            className="grid size-10 place-items-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
            {sombre ? <HiOutlineSun size={20} /> : <HiOutlineMoon size={20} />}
        </button>
    );
}
