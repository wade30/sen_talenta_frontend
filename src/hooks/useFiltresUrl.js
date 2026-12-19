import { useSearchParams } from 'react-router-dom';

/** Filtres, recherche et page stockés dans l'URL : la recherche se partage et le bouton retour fonctionne. */
export function useFiltresUrl(defauts) {
    const [params, setParams] = useSearchParams();
    const valeurs = Object.fromEntries(Object.entries(defauts).map(([k, d]) => [k, params.get(k) ?? d]));
    valeurs.page = Number(params.get('page') ?? 1);

    const maj = (patch, { replace = 'q' in patch && params.has('q') } = {}) => {
        const suivant = new URLSearchParams(params);
        for (const [cle, valeur] of Object.entries({ page: 1, ...patch })) {
            const defaut = cle === 'page' ? 1 : defauts[cle];
            if (valeur === '' || valeur === defaut) suivant.delete(cle);
            else suivant.set(cle, valeur);
        }
        if (suivant.toString() !== params.toString()) setParams(suivant, { replace });
    };
    const reinitialiser = () => maj(defauts, { replace: false });
    const actifs = Object.keys(defauts).filter((k) => valeurs[k] !== defauts[k]).length;
    return { valeurs, maj, reinitialiser, actifs };
}

export function paginer(items, pageDemandee, taille) {
    const total = items.length;
    const pages = Math.max(1, Math.ceil(total / taille));
    const page = Number.isSafeInteger(pageDemandee) && pageDemandee > 0 ? Math.min(pageDemandee, pages) : 1;
    const debut = (page - 1) * taille;
    return { total, pages, page, resultats: items.slice(debut, debut + taille) };
}
