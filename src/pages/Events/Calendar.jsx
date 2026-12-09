import { HiOutlineCalendar, HiOutlineX } from 'react-icons/hi';

export default function Calendar({ selectedDate, onSelectDate }) {
    // Exemples de jours du mois en cours
    const days = [
        { day: 'LUN', date: '10', fullDate: '2026-08-10' },
        { day: 'MAR', date: '11', fullDate: '2026-08-11' },
        { day: 'MER', date: '12', fullDate: '2026-08-12' },
        { day: 'JEU', date: '13', fullDate: '2026-08-13' },
        { day: 'VEN', date: '14', fullDate: '2026-08-14' },
        { day: 'SAM', date: '15', fullDate: '2026-08-15', hasEvent: true },
        { day: 'DIM', date: '16', fullDate: '2026-08-16' }
    ];

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold text-amber-500 tracking-wide flex items-center gap-2">
                    <HiOutlineCalendar size={18} /> Filtrer par date
                </h2>
                {selectedDate && (
                    <button
                        onClick={() => onSelectDate(null)}
                        className="text-[11px] font-bold text-slate-400 hover:text-white flex items-center gap-1 "
                    >
                        <HiOutlineX size={12} /> Réinitialiser la date
                    </button>
                )}
            </div>

            <div className="grid grid-cols-7 gap-2">
                {days.map((item) => {
                    const isSelected = selectedDate === item.fullDate;
                    return (
                        <button
                            key={item.fullDate}
                            onClick={() => onSelectDate(isSelected ? null : item.fullDate)}
                            className={`p-3 rounded-2xl flex flex-col items-center justify-center transition-all ${
                                isSelected
                                    ? 'bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20'
                                    : 'bg-slate-950 border border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white'
                            }`}
                        >
                            <span className="text-[11px] font-bold ">{item.day}</span>
                            <span className="text-sm font-bold mt-1">{item.date}</span>
                            {item.hasEvent && !isSelected && (
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1"></span>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}