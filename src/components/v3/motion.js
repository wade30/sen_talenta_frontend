// Vocabulaire de mouvement partagé par tout le site V3.
// Toutes les animations se désactivent si `prefers-reduced-motion`.

export const EASE = [0.22, 1, 0.36, 1];

export const VIEWPORT = { once: true, margin: '0px 0px -90px 0px' };

export const stagger = (delay = 0, step = 0.08) => ({
    hidden: {},
    show: {
        transition: { delayChildren: delay, staggerChildren: step },
    },
});

/** Props de groupe : à étaler sur le conteneur parent. */
export const revealGroup = (delay = 0, step = 0.08) => ({
    initial: 'hidden',
    whileInView: 'show',
    viewport: VIEWPORT,
    variants: stagger(delay, step),
});

export const rise = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const riseSoft = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export const slideIn = {
    hidden: { opacity: 0, x: -18 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
};

export const pop = {
    hidden: { opacity: 0, scale: 0.86 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: EASE } },
};

export const zoomIn = {
    hidden: { opacity: 0, scale: 1.04 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: EASE } },
};

export const fade = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

export const drawX = {
    hidden: { scaleX: 0 },
    show: { scaleX: 1, transition: { duration: 0.7, ease: EASE } },
};
