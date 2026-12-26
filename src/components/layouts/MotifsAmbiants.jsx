import { useEffect, useRef } from 'react';

const SURFACES = [
    '.talenta-opening', '.talenta-tisse', '.talenta-chapo', '.talenta-catalogue__rail',
    '.talenta-pricing-card', '.talenta-pricing-alert', '.st-auth-wax__pagne',
    '.talenta-fond-page > :first-child',
].join(', ');

export default function MotifsAmbiants({ children }) {
    const site = useRef(null);

    useEffect(() => {
        const racine = site.current;
        if (!racine || typeof IntersectionObserver !== 'function') return;

        const visibilite = new IntersectionObserver((entries) => {
            for (const { target, isIntersecting } of entries) {
                target.toggleAttribute('data-motif-hors-champ', !isIntersecting);
            }
        });
        const surveiller = (element) => {
            if (element.matches(SURFACES)) visibilite.observe(element);
            element.querySelectorAll(SURFACES).forEach((surface) => visibilite.observe(surface));
        };
        const changements = new MutationObserver((mutations) => {
            for (const { addedNodes, removedNodes } of mutations) {
                for (const noeud of removedNodes) {
                    if (noeud.nodeType !== 1 || racine.contains(noeud)) continue;
                    visibilite.unobserve(noeud);
                    noeud.querySelectorAll(SURFACES).forEach((surface) => visibilite.unobserve(surface));
                }
                for (const noeud of addedNodes) {
                    if (noeud.nodeType === 1 && racine.contains(noeud)) surveiller(noeud);
                }
            }
        });

        surveiller(racine);
        changements.observe(racine, { childList: true, subtree: true });
        return () => {
            changements.disconnect();
            visibilite.disconnect();
        };
    }, []);

    return (
        <div ref={site} className="talenta-app">
            {children}
        </div>
    );
}
