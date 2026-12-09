import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlinePlay, HiOutlineSearch } from 'react-icons/hi';
import Button from '../../components/ui/Button.jsx';

/** Hero de la présentation V1 : promesse, recherche globale, deux actions, photo africaine. */
export default function Hero() {
    const [q, setQ] = useState('');
    const aller = useNavigate();
    const chercher = (e) => { e.preventDefault(); aller(q.trim() ? `/projects?q=${encodeURIComponent(q.trim())}` : '/projects'); };

    return (
        <section className="relative isolate overflow-hidden bg-slate-950 text-white">
            <img src="/img/photos/hero-accueil.jpg" alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-45 lg:hidden" />
            <img src="/img/photos/hero-accueil.jpg" alt="" className="photo-fondu absolute inset-y-0 right-0 -z-10 hidden h-full w-3/5 object-cover lg:block" />
            <div className="mx-auto max-w-7xl px-4 pb-28 pt-16 sm:px-6 lg:px-8 lg:pb-32 lg:pt-24">
                <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">
                    Les talents africains d’aujourd’hui,
                    <span className="block text-orange-500">les opportunités de demain.</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg text-slate-200">
                    SEN TALENTA connecte les talents des industries culturelles et créatives (ICC) en Afrique aux formations, opportunités, accompagnements et financements.
                </p>
                <form onSubmit={chercher} role="search" className="mt-8 flex max-w-xl overflow-hidden rounded-full bg-white p-1.5 shadow-lg">
                    <label htmlFor="recherche-accueil" className="sr-only">Rechercher un projet, une formation, une opportunité</label>
                    <HiOutlineSearch className="ml-3 mt-3 shrink-0 text-slate-400" size={20} aria-hidden="true" />
                    <input id="recherche-accueil" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un projet, une formation, une opportunité…" className="min-w-0 flex-1 bg-transparent px-3 text-base text-slate-900 outline-none placeholder:text-slate-500" />
                    <Button type="submit" variante="soleil" taille="sm">Rechercher</Button>
                </form>
                <div className="mt-6 flex flex-wrap gap-3">
                    <Button to="/projets/deposer" variante="soleil" taille="lg">Je porte un projet</Button>
                    <Button to="/about" taille="lg" className="border border-white/50 !bg-transparent text-white hover:!bg-white/10"><HiOutlinePlay aria-hidden="true" /> Découvrir la plateforme</Button>
                </div>
            </div>
            <div className="bande-wax" aria-hidden="true" />
        </section>
    );
}
