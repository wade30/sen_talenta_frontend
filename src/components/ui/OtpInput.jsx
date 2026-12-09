import { useRef } from 'react';

/** Saisie du code à 6 chiffres (TOTP/SMS) : collage, flèches, retour arrière, autocomplétion mobile. */
export default function OtpInput({ valeur, onChange, longueur = 6, erreur, autoFocus = true }) {
    const refs = useRef([]);
    const chiffres = valeur.padEnd(longueur, ' ').split('');
    const maj = (i, c) => {
        const t = chiffres.slice(); t[i] = c || ' ';
        onChange(t.join('').replace(/\s+$/, ''));
    };
    return (
        <div>
            <div className="flex justify-center gap-2" role="group" aria-label="Code de sécurité à 6 chiffres">
                {chiffres.map((c, i) => (
                    <input
                        key={i} ref={(el) => (refs.current[i] = el)} inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'}
                        maxLength={1} autoFocus={autoFocus && i === 0} aria-label={`Chiffre ${i + 1}`} value={c.trim()}
                        aria-invalid={Boolean(erreur) || undefined}
                        onChange={(e) => { const v = e.target.value.replace(/\D/g, ''); maj(i, v); if (v && refs.current[i + 1]) refs.current[i + 1].focus(); }}
                        onKeyDown={(e) => {
                            if (e.key === 'Backspace' && !c.trim() && refs.current[i - 1]) refs.current[i - 1].focus();
                            if (e.key === 'ArrowLeft' && refs.current[i - 1]) refs.current[i - 1].focus();
                            if (e.key === 'ArrowRight' && refs.current[i + 1]) refs.current[i + 1].focus();
                        }}
                        onPaste={(e) => { e.preventDefault(); const t = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, longueur); onChange(t); refs.current[Math.min(t.length, longueur - 1)]?.focus(); }}
                        className={`chiffre size-12 rounded-xl border bg-white text-center text-xl font-bold text-slate-900 dark:bg-slate-900 dark:text-white ${erreur ? 'border-rose-500' : 'border-slate-300 dark:border-slate-600'}`}
                    />
                ))}
            </div>
            {erreur && <p role="alert" className="mt-2 text-center text-sm font-medium text-rose-700 dark:text-rose-300">{erreur}</p>}
        </div>
    );
}
