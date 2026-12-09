import { useSearchParams } from 'react-router-dom';

/** Filtres, recherche et page stockés dans l'URL : la recherche se partage et le bouton retour fonctionne. */
export function useFiltresUrl(defauts) {
    const [params, setParams] = useSearchParams();
    const valeurs = Object.fromEntries(Object.entries(defauts).map(([k, d]) => [k, params.get(k) ?? d]));
    valeurs.page = Number(params.get('page') ?? 1) || 1;
    const maj = (patch) => {
        const suivant = new URLSearchParams(params);
        Object.entries({ page: 1, ...patch }).forEach(([k, v]) => (v === '' || v === defauts[k] || (k === 'page' && v === 1) ? suivant.delete(k) : suivant.set(k, v)));
        setParams(suivant, { replace: true });
    };
    const reinitialiser = () => setParams(new URLSearchParams(), { replace: true });
    const actifs = Object.keys(defauts).filter((k) => valeurs[k] !== defauts[k]).length;
    return { valeurs, maj, reinitialiser, actifs };
}

export const paginer = (items, page, taille) => ({
    total: items.length, pages: Math.max(1, Math.ceil(items.length / taille)),
    page: Math.min(page, Math.max(1, Math.ceil(items.length / taille))),
    resultats: items.slice((page - 1) * taille, page * taille),
});
