import { HiOutlineAcademicCap, HiOutlineClock, HiOutlineBookOpen, HiStar } from 'react-icons/hi';

function Hero({ course }) {
    return (
        <section className="bg-slate-900 border-b border-slate-800 py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full text-[11px] font-bold ">
                        {course.category}
                    </span>
                    <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-[11px] font-bold ">
                        Niveau: {course.level}
                    </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                    {course.title}
                </h1>

                <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-bold text-slate-300">
                    <span className="flex items-center gap-1.5 text-amber-500">
                        <HiStar size={16} /> {course.rating} ({course.reviewsCount} avis)
                    </span>
                    <span className="flex items-center gap-1.5"><HiOutlineClock size={16} className="text-amber-500" /> {course.duration}</span>
                    <span className="flex items-center gap-1.5"><HiOutlineBookOpen size={16} className="text-amber-500" /> {course.lessonsCount} leçons</span>
                    <span className="flex items-center gap-1.5"><HiOutlineAcademicCap size={16} className="text-amber-500" /> Par {course.instructor.name}</span>
                </div>
            </div>
        </section>
    );
}

export default Hero;