import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function FooterLinks() {
    const linkSections = [
        {
            title: "Plateforme",
            links: [
                { label: "Talents & Projets", href: "/talents" },
                { label: "Programmes SenTalenta", href: "/programs" },
                { label: "Opportunités & Appels", href: "/opportunities" },
                { label: "Offres de Financement", href: "/funding" },
            ]
        },
        {
            title: "Ressources",
            links: [
                { label: "Formations & Masterclasses", href: "/training" },
                { label: "Agenda Événements", href: "/events" },
                { label: "Actualités & Veille", href: "/news" },
                { label: "Guide du Porteur", href: "/guides" },
            ]
        },
        {
            title: "Écosystème",
            links: [
                { label: "À propos de SenTalenta", href: "/about" },
                { label: "Réseau de Partenaires", href: "/partners" },
                { label: "Contact & Support", href: "/contact" },
                { label: "Foire aux Questions", href: "/faq" },
            ]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            }
        }
    };

    const sectionVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] }
        }
    };

    return (
        <motion.nav
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-8 font-sans antialiased"
            aria-label="Navigation pied de page"
        >
            {linkSections.map((section, idx) => (
                <motion.div key={idx} variants={sectionVariants} className="space-y-3">
                    <h4 className="text-xs font-black uppercase tracking-widest text-white">
                        {section.title}
                    </h4>
                    <ul className="space-y-2.5">
                        {section.links.map((link, lIdx) => (
                            <li key={lIdx}>
                                <motion.div whileHover={{ x: 3 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                                    <Link
                                        to={link.href}
                                        className="inline-block text-xs font-medium text-slate-400 hover:text-blue-400 transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            ))}
        </motion.nav>
    );
}