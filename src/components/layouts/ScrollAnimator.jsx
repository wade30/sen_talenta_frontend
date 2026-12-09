import 'react';
import { motion } from 'framer-motion';

export default function ScrollAnimator({
                                           children,
                                           direction = 'up',
                                           delay = 0,
                                           duration = 0.6,
                                           className = ''
                                       }) {
    // Définition des directions de départ pour l'effet de glissement
    const directions = {
        up: { y: 40, x: 0 },
        down: { y: -40, x: 0 },
        left: { x: 40, y: 0 },
        right: { x: -40, y: 0 },
        none: { x: 0, y: 0 }
    };

    const initialPos = directions[direction] || directions.up;

    return (
        <motion.div
            initial={{ opacity: 0, ...initialPos, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }} // Déclenche l'animation un peu avant l'affichage complet
            transition={{
                duration: duration,
                delay: delay,
                ease: [0.25, 1, 0.5, 1] // Courbe d'accélération fluide type "PowerPoint"
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}