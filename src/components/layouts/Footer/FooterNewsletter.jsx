import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineArrowNarrowRight, HiOutlineCheckCircle } from 'react-icons/hi';

export default function FooterNewsletter() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email.trim()) {
            setSubscribed(true);
            setEmail('');
        }
    };

    return (
        <div className="space-y-3 font-sans antialiased">
            <h4 className="text-xs font-black uppercase tracking-widest text-white">
                Newsletter Sectorielle
            </h4>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">
                Abonnez-vous pour recevoir les opportunités de financement et l'actualité de l'écosystème.
            </p>

            <AnimatePresence mode="wait">
                {subscribed ? (
                    <motion.div
                        key="success-message"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center gap-2 p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400 text-xs font-bold shadow-xs"
                    >
                        <HiOutlineCheckCircle size={18} className="shrink-0" />
                        <span>Merci ! Votre inscription est confirmée.</span>
                    </motion.div>
                ) : (
                    <motion.form
                        key="newsletter-form"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        onSubmit={handleSubmit}
                        className="space-y-2"
                    >
                        <div className="relative">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="votre@email.com"
                                className="w-full bg-slate-900 border border-slate-800 text-xs text-white p-3.5 rounded-2xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder:text-slate-600"
                            />
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-wider text-[10px] py-3.5 px-4 rounded-2xl transition-colors duration-300 flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 cursor-pointer"
                        >
                            <span>S'abonner à la veille</span>
                            <HiOutlineArrowNarrowRight size={14} />
                        </motion.button>
                    </motion.form>
                )}
            </AnimatePresence>
        </div>
    );
}