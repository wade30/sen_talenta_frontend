
export default function Biography({ bio }) {
    const content = bio || 'Spécialisé en design d\'identité et en branding culturel, je fusionne l\'esthétique minimale contemporaine avec les motifs géométriques traditionnels d\'Afrique de l\'Ouest. Mon objectif est d\'aider les marques locales à se structurer et à obtenir un impact fort sur la scène internationale.';

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-slate-950 font-bold text-xs tracking-wide border-b border-slate-100 pb-3">
                Parcours & Démarche
            </h2>
            <div className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed space-y-3">
                <p>{content}</p>
            </div>
        </div>
    );
}