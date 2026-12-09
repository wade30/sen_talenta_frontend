import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMail, HiOutlineCheck, HiOutlineSparkles } from 'react-icons/hi';

export default function Newsletter() {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setIsSubmitted(true);
            setEmail('');
        }
    };

    return (
        <section className="py-16 lg:py-24 max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 font-sans antialiased bg-transparent">

            {/* Carte conteneur animée avec dégradé semi-transparent Bleu / Sky & Flou de fond */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                className="relative overflow-hidden bg-gradient-to-br from-blue-950/90 via-slate-900/90 to-sky-950/90 backdrop-blur-md text-white rounded-3xl p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-8 shadow-2xl shadow-blue-950/20 border border-blue-800/40"
            >

                {/* Reflets visuels d'arrière-plan */}
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />

                {/* En-tête & Badge */}
                <div className="relative z-10 space-y-4 flex flex-col items-center">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-sky-300 bg-blue-950/80 backdrop-blur-xs border border-blue-700/60 px-3.5 py-1 rounded-full shadow-inner">
                        <HiOutlineSparkles size={13} className="text-sky-400" />
                        Restez à la pointe de l'écosystème
                    </span>

                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white max-w-xl">
                        Recevez les Meilleures <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-sky-200 to-blue-200">Opportunités ICC</span>
                    </h2>

                    <p className="text-xs sm:text-sm font-medium text-slate-300 max-w-lg mx-auto leading-relaxed">
                        Chaque semaine, retrouvez une sélection exclusive d'appels à projets, bourses de financement et événements clés directement dans votre boîte mail.
                    </p>
                </div>

                {/* Formulaire d'abonnement / Message de confirmation avec AnimatePresence */}
                <div className="relative z-10 min-h-[50px] flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        {isSubmitted ? (
                            <motion.div
                                key="success-message"
                                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="inline-flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold text-xs uppercase tracking-wider px-6 py-4 rounded-2xl shadow-lg backdrop-blur-md"
                            >
                                <HiOutlineCheck size={20} className="text-emerald-400" />
                                <span>Votre inscription a bien été enregistrée !</span>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="newsletter-form"
                                initial={{ opacity: 1 }}
                                exit={{ opacity: 0, y: -10 }}
                                onSubmit={handleSubmit}
                                className="flex flex-col sm:flex-row gap-3 max-w-md w-full mx-auto"
                            >
                                <div className="relative flex-1">
                                    <HiOutlineMail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Adresse email professionnelle"
                                        className="w-full pl-11 pr-5 py-3.5 rounded-2xl bg-white/10 dark:bg-slate-900/80 backdrop-blur-md text-white placeholder:text-slate-400 text-xs font-semibold outline-none border border-blue-500/30 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 shadow-inner transition-all"
                                        required
                                    />
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.95 }}
                                    type="submit"
                                    className="bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-wider text-xs px-7 py-3.5 rounded-2xl shrink-0 transition-colors shadow-lg shadow-blue-900/40 cursor-pointer"
                                >
                                    S'abonner
                                </motion.button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>

                <p className="relative z-10 text-[10px] font-medium text-slate-400">
                    Pas de spam. Désabonnement possible à tout moment en un clic.
                </p>

            </motion.div>
        </section>
    );
}