import React, { useState } from 'react';
import CourseCard from './CourseCard';
import {
    HiOutlineAcademicCap,
    HiX,
    HiOutlineClock,
    HiOutlineBookOpen,
    HiOutlineUser,
    HiOutlineCheckCircle,
    HiOutlineRefresh
} from 'react-icons/hi';

export default function CourseGrid({
                                       courses = [],
                                       searchQuery = '',
                                       category = 'all',
                                       filter = 'all',
                                       onReset
                                   }) {
    const [selectedCourse, setSelectedCourse] = useState(null);

    // Filtrage dynamique des formations
    const filteredCourses = courses.filter((course) => {
        const matchesSearch = searchQuery === '' ||
            course.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.instructor?.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory = category === 'all' ||
            course.category?.toLowerCase() === category.toLowerCase() ||
            course.category?.toLowerCase().includes(category.toLowerCase());

        const matchesFilter = filter === 'all' ||
            (filter === 'free' && course.price?.toLowerCase().includes('gratuit')) ||
            (filter === 'paid' && !course.price?.toLowerCase().includes('gratuit'));

        return matchesSearch && matchesCategory && matchesFilter;
    });

    const handleSelectCourse = (course) => {
        if (selectedCourse?.id === course.id) {
            setSelectedCourse(null);
        } else {
            setSelectedCourse(course);
        }
    };

    // État vide
    if (!filteredCourses.length) {
        return (
            <div className="flex flex-col items-center justify-center py-16 px-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl text-center space-y-4 transition-colors duration-300 font-sans antialiased shadow-xs">
                <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <HiOutlineAcademicCap size={28} />
                </div>
                <div className="space-y-1">
                    <h3 className="text-sm font-black uppercase text-slate-900 dark:text-white tracking-wider">
                        Aucune formation trouvée
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm font-medium">
                        Aucun module de formation ne correspond à vos critères actuels. Essayez de réinitialiser la recherche ou de modifier vos filtres.
                    </p>
                </div>
                {onReset && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-2xl transition-all duration-200 shadow-md shadow-blue-600/20 active:scale-95 cursor-pointer"
                    >
                        <HiOutlineRefresh size={16} />
                        Réinitialiser les filtres
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-8 font-sans antialiased">
            {/* Grille principale des cours */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-300">
                {filteredCourses.map((course) => (
                    <CourseCard
                        key={course.id}
                        course={course}
                        isSelected={selectedCourse?.id === course.id}
                        onSelect={() => handleSelectCourse(course)}
                    />
                ))}
            </div>

            {/* Volet de détail interactif lorsqu'un cours est sélectionné */}
            {selectedCourse && (
                <div className="relative bg-white dark:bg-slate-900 border border-blue-600/40 dark:border-blue-500/40 rounded-3xl p-6 sm:p-8 shadow-xl shadow-blue-500/5 transition-all duration-300 space-y-6">
                    {/* Bouton de fermeture */}
                    <button
                        type="button"
                        onClick={() => setSelectedCourse(null)}
                        aria-label="Fermer le volet de détail"
                        className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                        <HiX size={20} />
                    </button>

                    <div className="space-y-4 pr-8">
                        <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-wider">
                            <span className="text-blue-600 dark:text-blue-400 bg-blue-600/10 px-3 py-1 rounded-full border border-blue-500/20">
                                {selectedCourse.category}
                            </span>
                            <span className="text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                                {selectedCourse.price}
                            </span>
                            {selectedCourse.level && (
                                <span className="text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                                    Niveau : {selectedCourse.level}
                                </span>
                            )}
                        </div>

                        <h2 className="text-xl sm:text-2xl font-black uppercase text-slate-900 dark:text-white leading-snug">
                            {selectedCourse.title}
                        </h2>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
                        {selectedCourse.description}
                    </p>

                    {/* Fiche récapitulative */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400">
                                <HiOutlineClock size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase text-slate-400">Durée globale</p>
                                <p className="text-xs font-black text-slate-900 dark:text-white">{selectedCourse.duration}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400">
                                <HiOutlineBookOpen size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase text-slate-400">Programme</p>
                                <p className="text-xs font-black text-slate-900 dark:text-white">{selectedCourse.lessonsCount} chapitres</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400">
                                <HiOutlineUser size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase text-slate-400">Formateur principal</p>
                                <p className="text-xs font-black text-slate-900 dark:text-white">{selectedCourse.instructor}</p>
                            </div>
                        </div>
                    </div>

                    {/* Actions directes */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
                            <HiOutlineCheckCircle size={18} className="text-emerald-500 shrink-0" />
                            <span>Attestation de réussite délivrée à la fin de la formation</span>
                        </div>

                        <button
                            type="button"
                            className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-2xl transition-all duration-200 shadow-md shadow-blue-600/20 active:scale-95 cursor-pointer text-center"
                        >
                            Confirmer l'inscription au cours
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}