import { motion } from 'framer-motion';

const sectionVariants = {
    hidden: {
        opacity: 0,
        y: 35
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1], // Beziers easing pour une sensation fluide
        }
    }
};

export default function SectionWrapper({ children, className = '' }) {
    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }} // L'animation se déclenche une seule fois, 80px avant d'atteindre la section
            variants={sectionVariants}
            className={className}
        >
            {children}
        </motion.section>
    );
}