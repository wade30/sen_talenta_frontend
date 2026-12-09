import Button from './Button.jsx';

export default function PaginationSimple({ page, pages, onChange }) {
    if (pages <= 1) return null;
    return (
        <nav className="mt-10 flex items-center justify-center gap-3" aria-label="Pagination">
            <Button variante="contour" taille="sm" disabled={page <= 1} onClick={() => onChange(page - 1)}>Précédent</Button>
            <span className="chiffre text-sm text-slate-600 dark:text-slate-300">Page {page} sur {pages}</span>
            <Button variante="contour" taille="sm" disabled={page >= pages} onClick={() => onChange(page + 1)}>Suivant</Button>
        </nav>
    );
}
