
const CREATIONS = [
    { title: "Identité Visuelle Dakar Hub", type: "Branding", img: "/img/photos/portfolio-3.jpg" },
    { title: "Interface Mobile Naatangue", type: "UI/UX Design", img: "/img/photos/portfolio-5.jpg" }
];

export default function Portfolio() {
    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-slate-950 font-bold text-xs tracking-wide border-b border-slate-100 pb-3">
                Vitrine de Réalisations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CREATIONS.map((work, idx) => (
                    <div key={idx} className="group border border-slate-100 rounded-2xl overflow-hidden shadow-sm bg-slate-50">
                        <div className="aspect-video w-full overflow-hidden bg-slate-200">
                            <img src={work.img} alt={work.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                        </div>
                        <div className="p-4 bg-white space-y-0.5">
                            <span className="text-[11px] font-bold text-blue-700 tracking-wide">{work.type}</span>
                            <h3 className="text-slate-900 font-extrabold text-xs tracking-tight group-hover:text-blue-700 transition-colors truncate">
                                {work.title}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}