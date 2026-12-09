// Partners.jsx

export function Partners({ list = [] }) {
    return (
        <section className="space-y-4 text-center">
            <h2 className="text-xs font-bold text-slate-500 tracking-wide">Partenaires Réseau & Institutionnels</h2>
            <div className="flex flex-wrap items-center justify-center gap-4">
                {list.map((partner, idx) => (
                    <span key={idx} className="bg-slate-900 border border-slate-800 px-5 py-3 rounded-2xl text-xs font-bold text-slate-300 ">
                        {partner}
                    </span>
                ))}
            </div>
        </section>
    );
}


export default Partners;