import { Component } from 'react';

/** Dernier filet de sécurité : un écran lisible plutôt qu'une page blanche. Sentry s'y branche via window.Sentry si présent. */
export default class ErrorBoundary extends Component {
    state = { erreur: null };
    static getDerivedStateFromError(erreur) { return { erreur }; }
    componentDidCatch(erreur, info) { window.Sentry?.captureException?.(erreur, { extra: info }); }
    render() {
        if (!this.state.erreur) return this.props.children;
        return (
            <div role="alert" className="talenta-tisse mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center gap-4 p-6 text-center">
                <div className="bande-wax w-24 rounded-full" aria-hidden="true" />
                <h1 className="text-2xl font-extrabold">Un incident est survenu</h1>
                <p className="text-slate-600 dark:text-slate-300">L’erreur a été signalée à l’équipe. Vous pouvez recharger la page ; vos données saisies ailleurs ne sont pas perdues.</p>
                <button onClick={() => window.location.reload()} className="h-11 rounded-xl bg-blue-700 px-5 font-semibold text-white">Recharger la page</button>
            </div>
        );
    }
}
