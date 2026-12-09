import Button from './Button.jsx';
export default function EtatVide({ titre, texte, action, to }) {
    return (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
            <div className="bande-wax mx-auto mb-5 w-24 rounded-full" aria-hidden="true" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{titre}</h3>
            {texte && <p className="mx-auto mt-1.5 max-w-md text-slate-600 dark:text-slate-300">{texte}</p>}
            {action && to && <Button to={to} variante="contour" className="mt-5">{action}</Button>}
        </div>
    );
}
