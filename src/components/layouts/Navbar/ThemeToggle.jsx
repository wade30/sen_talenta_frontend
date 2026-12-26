import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const CLE = 'talenta.theme.preference';

export default function ThemeToggle() {
    const [sombre, setSombre] = useState(() => document.documentElement.classList.contains('dark'));

    function changerTheme() {
        const actif = !sombre;
        const theme = actif ? 'dark' : 'light';
        setSombre(actif);
        document.documentElement.classList.toggle('dark', actif);
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', actif ? '#0f0d0b' : '#faf8f5');
        document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme);
        try { localStorage.setItem(CLE, theme); } catch { /* mode privé */ }
    }

    return (
        <button
            type="button" onClick={changerTheme} aria-pressed={sombre}
            aria-label={sombre ? 'Passer au thème clair' : 'Passer au thème sombre'}
            className="grid size-11 place-items-center rounded-lg text-[var(--st-ink)] hover:bg-[var(--st-clay)]"
        >
            {sombre ? <Sun size={19} strokeWidth={1.8} aria-hidden="true" /> : <Moon size={19} strokeWidth={1.8} aria-hidden="true" />}
        </button>
    );
}
