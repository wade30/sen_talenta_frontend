import { useState } from 'react';
import Terms from './Terms';
import Privacy from './Privacy';
import Cookies from './Cookies';
import LegalNotice from './LegalNotice';
import GDPR from './GDPR';

export default function Legal() {
    const [activeTab, setActiveTab] = useState('terms');

    const tabs = [
        { id: 'terms', label: 'CGU / CGV' },
        { id: 'privacy', label: 'Confidentialité' },
        { id: 'cookies', label: 'Gestion des Cookies' },
        { id: 'notice', label: 'Mentions Légales' },
        { id: 'gdpr', label: 'RGPD & Données' },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'terms':
                return <Terms />;
            case 'privacy':
                return <Privacy />;
            case 'cookies':
                return <Cookies />;
            case 'notice':
                return <LegalNotice />;
            case 'gdpr':
                return <GDPR />;
            default:
                return <Terms />;
        }
    };

    return (
        <div className="bg-slate-950 text-slate-100 min-h-screen space-y-12 pb-20 pt-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                {/* Header */}
                <div className="text-center space-y-4">
                    <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide inline-block">
                        Cadre Réglementaire & Juridique
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                        Informations Légales
                    </h1>
                    <p className="text-slate-400 text-xs sm:text-sm font-medium max-w-xl mx-auto">
                        Consultez nos engagements de transparence, nos conditions d'utilisation et notre politique de protection de la vie privée.
                    </p>
                </div>

                {/* Onglets de navigation */}
                <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-900">
                    {tabs.map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-4 py-2.5 rounded-xl text-xs font-bold  whitespace-nowrap transition-all ${
                                    isActive
                                        ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                                        : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                                }`}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Zone de contenu juridique */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 text-slate-300 text-xs sm:text-sm leading-relaxed space-y-8">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
}