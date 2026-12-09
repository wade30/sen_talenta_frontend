import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineClock, HiOutlineBookOpen, HiOutlineUser, HiOutlineAcademicCap } from 'react-icons/hi';

export default function CourseCard({ course, onSelect, isSelected = false }) {
    if (!course) return null;

    return (
        <div
            className={`bg-white dark:bg-slate-900 border rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 shadow-xs hover:shadow-xl hover:shadow-blue-500/5 space-y-5 group font-sans antialiased ${
                isSelected
                    ? 'border-blue-600 ring-2 ring-blue-600/20 dark:border-blue-500'
                    : 'border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50'
            }`}
        >
            <div className="space-y-4">
                {/* Image de couverture optionnelle */}
                {course.image && (
                    <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                        <img
                            src={course.image}
                            alt={course.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {course.level && (
                            <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg border border-white/10">
                                {course.level}
                            </span>
                        )}
                    </div>
                )}

                {/* Badge Catégorie & Prix */}
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider gap-2">
                    <span className="text-blue-600 dark:text-blue-400 bg-blue-500/10 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-500/20 truncate">
                        {course.category}
                    </span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-black bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20 shrink-0">
                        {course.price}
                    </span>
                </div>

                {/* Titre & Description */}
                <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-black uppercase text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-2">
                        {course.title}
                    </h3>
                    {course.format && (
                        <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                            Format : {course.format}
                        </p>
                    )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {course.description}
                </p>
            </div>

            {/* Informations & Bouton d'action */}
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    <span className="flex items-center gap-1">
                        <HiOutlineClock size={14} className="text-blue-600 dark:text-blue-400" />
                        <span>{course.duration}</span>
                    </span>
                    <span className="flex items-center gap-1">
                        <HiOutlineBookOpen size={14} className="text-blue-600 dark:text-blue-400" />
                        <span>{course.lessonsCount} leçons</span>
                    </span>
                    <span className="flex items-center gap-1">
                        <HiOutlineUser size={14} className="text-blue-600 dark:text-blue-400" />
                        <span className="truncate max-w-[90px]">{course.instructor}</span>
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    {onSelect ? (
                        <button
                            type="button"
                            onClick={onSelect}
                            className={`flex-1 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-200 shadow-xs active:scale-95 cursor-pointer text-center ${
                                isSelected
                                    ? 'bg-blue-600 text-white border border-blue-600'
                                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20'
                            }`}
                        >
                            {isSelected ? 'Masquer les détails' : 'S\'inscrire / Suivre'}
                        </button>
                    ) : (
                        <Link
                            to={`/training/${course.id}`}
                            className="block text-center flex-1 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-2xl transition-all duration-200 shadow-md shadow-blue-600/20 active:scale-95 cursor-pointer"
                        >
                            S'inscrire / Suivre
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}