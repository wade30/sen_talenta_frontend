import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlinePlus, HiOutlineQuestionMarkCircle } from 'react-icons/hi';

const FAQ_ITEMS = [
    {
        q: "Qu'est-ce que SEN TALENTA ?",
        a: "Une plateforme qui accompagne les porteurs de projets des industries culturelles et créatives, de la structuration du projet jusqu'à son financement et son développement. Elle est portée par IMPACT NAATANGUE et Foundiougne Hip Hop, dans l'écosystème NAATANGUE IN."
    },
    {
        q: "Comment fonctionne le financement participatif ?",
        a: "Les citoyens et la diaspora contribuent à un projet validé. Les fonds sont tracés et libérés par étapes. Pendant la phase pilote, aucun paiement réel n'est prélevé : nous finalisons d'abord le cadre juridique et les partenaires financiers réglementés."
    },
    {
        q: "Que doit faire un porteur de projet avant de lancer une campagne ?",
        a: "Faire vérifier son identité, structurer son projet avec un coach (budget, équipe, jalons), puis soumettre son dossier à l'examen de l'équipe NAATANGUE IN. La campagne n'est publiée qu'après validation."
    },
    {
        q: "Est-ce payant ?",
        a: "L'accès de base est gratuit : profil, exploration des projets, parcours de structuration. Des services de visibilité et de mise en avant pourront être payants ; leurs tarifs sont encore en cours de définition."
    },
    {
        q: "Mes données bancaires sont-elles stockées ?",
        a: "Non. Les paiements sont traités par Wave, Orange Money, Free Money ou Stripe. SEN TALENTA ne conserve ni numéro de carte ni code secret."
    }
];

export default function FAQ() {
    const [openIdx, setOpenIdx] = useState(null);

    return (
        <section className="w-full bg-transparent py-16 lg:py-24 transition-colors duration-300 font-sans antialiased">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

                {/* En-tête de section professionnel avec animation d'entrée */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center space-y-3 flex flex-col items-center"
                >
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40 backdrop-blur-xs border border-blue-200/50 dark:border-blue-800/40 px-3.5 py-1 rounded-full shadow-xs">
                        <HiOutlineQuestionMarkCircle size={14} />
                        Aide & Informations
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Foire Aux <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700">Questions</span>
                    </h2>
                    <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold max-w-lg leading-relaxed">
                        Retrouvez toutes les réponses aux questions les plus fréquemment posées sur nos programmes, financements et services.
                    </p>
                </motion.div>

                {/* Liste FAQ Accordéon avec animations de déroulement */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="space-y-3"
                >
                    {FAQ_ITEMS.map((item, idx) => {
                        const isOpen = openIdx === idx;
                        return (
                            <div
                                key={idx}
                                className={`rounded-2xl border transition-colors duration-300 overflow-hidden backdrop-blur-md ${
                                    isOpen
                                        ? "bg-white/80 dark:bg-slate-900/80 border-blue-500/50 shadow-lg shadow-blue-600/5"
                                        : "bg-transparent hover:bg-slate-900/10 dark:hover:bg-slate-900/30 border-slate-200/60 dark:border-slate-800/80 hover:border-blue-300 dark:hover:border-blue-800"
                                }`}
                            >
                                <button
                                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                                    aria-expanded={isOpen}
                                    className="w-full flex justify-between items-center text-left p-5 sm:p-6 group cursor-pointer gap-4"
                                >
                                    <span className={`font-extrabold text-xs sm:text-sm tracking-tight transition-colors ${
                                        isOpen
                                            ? "text-blue-600 dark:text-blue-400"
                                            : "text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400"
                                    }`}>
                                        {item.q}
                                    </span>
                                    <motion.div
                                        animate={{ rotate: isOpen ? 45 : 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                            isOpen
                                                ? "bg-blue-600 text-white"
                                                : "bg-slate-100/50 dark:bg-slate-800/50 backdrop-blur-xs text-slate-700 dark:text-slate-300 group-hover:bg-blue-50 dark:group-hover:bg-blue-950 group-hover:text-blue-600"
                                        }`}
                                    >
                                        <HiOutlinePlus size={16} />
                                    </motion.div>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            key="content"
                                            initial="collapsed"
                                            animate="open"
                                            exit="collapsed"
                                            variants={{
                                                open: { opacity: 1, height: "auto" },
                                                collapsed: { opacity: 0, height: 0 }
                                            }}
                                            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-5 sm:px-6 pb-6 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-medium leading-relaxed border-t border-slate-200/40 dark:border-slate-800/60 pt-4">
                                                {item.a}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </motion.div>

            </div>
        </section>
    );
}