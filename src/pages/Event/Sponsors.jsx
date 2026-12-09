// Sponsors.jsx

function Sponsors({ list = [] }) {
    return (
        <section className="space-y-4">
            <h2 className="text-xs font-bold text-slate-500 tracking-wide">Partenaires & Sponsors</h2>
            <div className="flex flex-wrap gap-3">
                {list.map((sponsor, idx) => (
                    <span key={idx} className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-xs font-bold text-slate-400 ">
                        {sponsor}
                    </span>
                ))}
            </div>
        </section>
    );
}

export default Sponsors;

