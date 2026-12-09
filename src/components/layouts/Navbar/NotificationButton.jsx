import React from 'react';
import { HiOutlineBell } from 'react-icons/hi';

export default function NotificationButton({ count = 3, onClick }) {
    // Formater l'affichage si le nombre de notifications est élevé
    const displayCount = count > 9 ? '9+' : count;

    return (
        <button
            type="button"
            onClick={onClick}
            className="group relative p-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 active:scale-95 transition-all duration-200 shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 font-sans antialiased"
            title="Notifications"
            aria-label={`Notifications (${count} non lues)`}
        >
            {/* Icône avec légère animation au survol */}
            <HiOutlineBell size={19} className="transition-transform duration-200 group-hover:rotate-12 group-hover:scale-105" />

            {/* Pastille de notification */}
            {count > 0 && (
                <span className="absolute top-1.5 right-1.5 flex items-center justify-center min-w-[16px] h-4 px-1 text-[9px] font-extrabold leading-none text-white bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-950 animate-pulse">
                    {displayCount}
                </span>
            )}
        </button>
    );
}