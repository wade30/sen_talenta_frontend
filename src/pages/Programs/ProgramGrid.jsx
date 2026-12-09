import { useState } from 'react';
import ProgramCard from './ProgramCard';
import Details from './Details';
import { HiOutlineSearchCircle, HiOutlineRefresh } from 'react-icons/hi';

export default function ProgramGrid({ programs = [], onReset }) {
    const [selectedProgram, setSelectedProgram] = useState(null);

    const handleSelectProgram = (program) => {
        if (selectedProgram?.id === program.id) {
            setSelectedProgram(null);
        } else {
            setSelectedProgram(program);
            // Faire défiler doucement vers le haut du composant pour voir les détails
            window.scrollTo({ top: 350, behavior: 'smooth' });
        }
    };

    // État vide lorsque aucun programme ne correspond aux critères
    if (!programs || programs.length === 0) {
        return (
            <div className="text-center py-16 px-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl space-y-4 transition-colors duration-300 shadow-xs">
                <div className="inline-flex p-3 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/40 rounded-2xl">
                    <HiOutlineSearchCircle size={36} />
                </div>
                <div className="space-y-1">
                    <h3 className="text-slate-900 dark:text-white font-bold text-sm tracking-tight">
                        Aucun programme trouvé
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-medium max-w-sm mx-auto">
                        Aucun dispositif ne correspond à vos critères actuels. Essayez de modifier vos termes de recherche ou de réinitialiser vos filtres.
                    </p>
                </div>
                {onReset && (
                    <div className="pt-2">
                        <button
                            type="button"
                            onClick={onReset}
                            className="inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 dark:hover:bg-blue-600 text-slate-800 dark:text-slate-200 hover:text-white dark:hover:text-white text-[11px] font-bold tracking-wide px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs active:scale-95"
                        >
                            <HiOutlineRefresh size={14} />
                            <span>Réinitialiser les filtres</span>
                        </button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Volet de Détails (s'affiche lorsqu'un programme est sélectionné) */}
            {selectedProgram && (
                <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                    <Details
                        program={selectedProgram}
                        onClose={() => setSelectedProgram(null)}
                    />
                </div>
            )}

            {/* Grille des Programmes */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {programs.map((program) => (
                    <ProgramCard
                        key={program.id}
                        program={program}
                        isSelected={selectedProgram?.id === program.id}
                        onSelect={() => handleSelectProgram(program)}
                    />
                ))}
            </div>
        </div>
    );
}