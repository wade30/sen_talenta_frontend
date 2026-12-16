// Offices.jsx
import { ExternalLink, MapPin } from 'lucide-react';

export function Offices({ list = [] }) {
    return (
        <section aria-labelledby="contact-bureaux" className="space-y-6">
            <h2 id="contact-bureaux" className="talenta-contact-heading">Bureaux en Afrique de l’Ouest</h2>

            <div className="grid gap-4 sm:grid-cols-2">
                {list.map((office) => {
                    const carte = encodeURIComponent(`${office.address}, ${office.city}`);
                    return (
                        <article
                            key={office.id}
                            className="flex flex-col rounded-[var(--st-radius)] border border-[var(--st-line)] bg-[var(--st-card)] p-5 sm:p-6"
                        >
                            <div className="flex items-start gap-3">
                                <MapPin size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--st-terra)]" />
                                <div>
                                    <h3 className="font-display text-xl font-semibold leading-tight text-[var(--st-ink)]">
                                        {office.city}, {office.country}
                                    </h3>
                                    <p className="mt-1 text-sm text-[var(--st-muted)]">{office.tag}</p>
                                </div>
                            </div>

                            <p className="mt-4 text-base text-[var(--st-muted)]">
                                {office.address}
                            </p>

                            <a
                                href={`tel:${office.phone.replace(/\s/g, '')}`}
                                className="mt-2 w-fit text-sm text-[var(--st-ink)] underline underline-offset-4 hover:text-[var(--st-terra)]"
                            >
                                {office.phone}
                            </a>

                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${carte}`}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="link-arrow mt-3 min-h-11 w-fit text-sm font-semibold text-[var(--st-terra)]"
                            >
                                Itinéraire à {office.city}
                                <ExternalLink size={14} aria-hidden="true" />
                            </a>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

export default Offices;
