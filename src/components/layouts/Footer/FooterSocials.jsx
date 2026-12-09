import React from 'react';
import { motion } from 'framer-motion';
import {
    FaLinkedinIn,
    FaTwitter,
    FaFacebookF,
    FaInstagram,
    FaYoutube
} from 'react-icons/fa';

export default function FooterSocials() {
    const socials = [
        { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
        { icon: FaTwitter, href: "https://twitter.com", label: "Twitter / X" },
        { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
        { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
        { icon: FaYoutube, href: "https://youtube.com", label: "YouTube" },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.3 }
        }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center gap-2.5"
            aria-label="Réseaux sociaux"
        >
            {socials.map((s, idx) => {
                const Icon = s.icon;
                return (
                    <motion.a
                        key={idx}
                        variants={itemVariants}
                        whileHover={{ y: -4, scale: 1.05 }}
                        whileTap={{ scale: 0.92 }}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-colors duration-300 flex items-center justify-center text-xs hover:shadow-lg hover:shadow-blue-600/25 cursor-pointer"
                    >
                        <Icon size={14} />
                    </motion.a>
                );
            })}
        </motion.div>
    );
}