import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HiOutlineRefresh, HiOutlineSearchCircle } from 'react-icons/hi';

import ProgramCard from './ProgramCard';
import Details from './Details';

export default function ProgramGrid({ programs = [], totalResults = 0, onReset }) {
    const [selectedProgram, setSelectedProgram] = useState(null);
    const reduce = useReducedMotion();

    const handleSelectProgram = (program) => {
        if (selectedProgram?.id === program.id) {
            setSelectedProgram(null);
        } else {
            setSelectedProgram(program);
            window.scrollTo({ top: 350, behavior: 'smooth' });
        }
    };

    if (!programs || programs.length === 0) {
        return (
            <div className="rounded-[var(--st-radius)] border border-dashed border-[var(--st-line)] bg-[var(--st-card)] px-6 py-16 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-[var(--st-clay)] text-[var(--st-terra)]">
                    <HiOutlineSearchCircle size={26} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[1.5rem] font-semibold tracking-[-0.02em] text-[var(--st-ink)]">
                    Aucun programme trouvé
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-[var(--st-muted)]">
                    Aucun dispositif ne correspond à vos critères. Modifiez votre
                    recherche ou réinitialisez les filtres.
                </p>
                {onReset && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="st-btn st-btn--forest st-btn--sm mt-6"
                    >
                        <HiOutlineRefresh size={14} aria-hidden="true" />
                        Réinitialiser les filtres
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-7">
            <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[var(--st-line)] pt-6">
                <div className="flex items-center gap-3">
                    <h2 className="st-kicker text-[var(--st-terra)]">Dispositifs</h2>
                    <span className="st-num text-[var(--st-muted)]">
                        {String(totalResults || programs.length).padStart(2, '0')}
                    </span>
                </div>
                <span className="st-kicker text-[var(--st-muted)]">
                    Accompagnement · Formation · Labellisation
                </span>
            </div>

            <AnimatePresence initial={false}>
                {selectedProgram && (
                    <motion.div
                        key={selectedProgram.id}
                        initial={reduce ? false : { opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? {} : { opacity: 0, y: -12 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Details
                            program={selectedProgram}
                            onClose={() => setSelectedProgram(null)}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
