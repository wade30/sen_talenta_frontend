
export default function LegalNotice() {
    return (
        <article className="space-y-6 [&_h2]:text-base [&_h2]:font-bold [&_h2]:uppercase [&_h2]:text-white [&_h2]:pt-4 [&_p]:text-slate-400 [&_p]:font-medium">
            <div className="border-b border-slate-800 pb-4">
                <h2 className="!text-xl !pt-0">Mentions Légales</h2>
                <p className="text-[11px] text-amber-500 font-mono font-bold mt-1">
                    Éditeur et Hébergeur
                </p>
            </div>

            <h2>1. Éditeur de la plateforme</h2>
            <p>
                Le site <span className="text-white font-bold">TALENTA.AFRICA</span> est édité par la société TALENTA SAS, au capital de 10.000.000 XOF.<br />
                Siège social : Immeuble TALENTA Hub, Avenue Cheikh Anta Diop, Fann, Dakar, Sénégal.<br />
                NINEA : 008923412 2V3 — RCCM : SN-DKR-2025-B-12345.
            </p>

            <h2>2. Direction de la Publication</h2>
            <p>
                Directeur de la publication : Équipe de Direction TALENTA.<br />
                E-mail de contact : legal@talenta.africa
            </p>

            <h2>3. Hébergement</h2>
            <p>
                La plateforme est hébergée sur des infrastructures cloud sécurisées à haute disponibilité.<br />
                Serveurs hébergés en centres de données certifiés ISO 27001.
            </p>
        </article>
    );
}