import { Link, useParams } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi';

import PageHeader from '../../components/v3/PageHeader.jsx';
import Terms from './Terms';
import Privacy from './Privacy';
import Cookies from './Cookies';
import LegalNotice from './LegalNotice';
import GDPR from './GDPR';

export default function Legal() {
    const { '*': chemin } = useParams();
    const activeTab = chemin === 'legal-notice' ? 'notice' : (chemin || 'terms');

    const tabs = [
        { id: 'terms', label: 'CGU / CGV' },
        { id: 'privacy', label: 'Confidentialité' },
        { id: 'cookies', label: 'Gestion des cookies' },
        { id: 'notice', label: 'Mentions légales' },
        { id: 'gdpr', label: 'RGPD & données' },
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
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            <PageHeader
                titre="Informations légales"
                texte="Consultez les conditions d’utilisation et les règles de protection de vos données."
                fil={[{ label: 'Informations légales' }]}
                meta="Mise à jour · juillet 2026"
            />

            <div className="st-shell mt-10 grid gap-9 sm:mt-12 lg:grid-cols-[16rem_1fr] lg:gap-12">
                {/* Sommaire */}
                <aside className="h-fit lg:sticky lg:top-24">
                    <p className="st-kicker text-[var(--st-muted)]">Sommaire</p>

                    <nav aria-label="Documents légaux" className="mt-3 border-t border-[var(--st-line)]">
                        <ul>
                            {tabs.map((tab) => {
                                const actif = activeTab === tab.id;
                                return (
                                    <li key={tab.id} className="border-b border-[var(--st-line)]">
                                        <Link
                                            to={`/legal/${tab.id}`}
                                            aria-current={actif ? 'page' : undefined}
                                            className={`block w-full py-3.5 text-left text-[13px] transition-colors ${
                                                actif
                                                    ? 'font-semibold text-[var(--st-terra)]'
                                                    : 'text-[var(--st-muted)] hover:text-[var(--st-ink)]'
                                            }`}
                                        >
                                            {tab.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    <div className="mt-6 rounded-[1.25rem] bg-[var(--st-forest)] p-5 text-[var(--st-on-forest)]">
                        <p className="st-kicker text-[var(--st-sun)]">Une question ?</p>
                        <p className="mt-2 text-[12px] leading-relaxed text-[#fbf6e9]/70">
                            Écrivez à notre équipe juridique pour toute demande de
                            précision.
                        </p>
                        <Link
                            to="/contact"
                            className="mt-4 inline-flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--st-sun)]"
                        >
                            Contacter
                            <HiOutlineArrowRight size={12} aria-hidden="true" />
                        </Link>
                    </div>
                </aside>

                {/* Document actif */}
                <div className="min-w-0">
                    <div className="st-prose !max-w-none rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)] p-6 [&>article>h2:first-child]:!mt-0 sm:p-10">
                        <div className="max-w-[66ch]">{renderContent()}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
