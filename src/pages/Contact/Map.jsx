import { ExternalLink, MapPin } from 'lucide-react';

const PLACE = 'Avenue Cheikh Anta Diop, Fann, Dakar, Sénégal';
const map = new URL('https://maps.google.com/maps');
map.search = new URLSearchParams({ q: PLACE, hl: 'fr', z: '16', output: 'embed' });
const directions = new URL('https://www.google.com/maps/dir/');
directions.search = new URLSearchParams({ api: '1', destination: PLACE });

export default function Map() {
    return (
        <section id="carte-contact" aria-labelledby="contact-carte-titre" className="talenta-contact-map">
            <div className="talenta-contact-map__header">
                <div className="flex min-w-0 items-start gap-3">
                    <MapPin size={22} aria-hidden="true" className="mt-1 shrink-0 text-[var(--st-terra)]" />
                    <div>
                        <h2 id="contact-carte-titre" className="talenta-contact-heading">Carte et itinéraire</h2>
                        <p className="mt-1 text-[var(--st-muted)]">Avenue Cheikh Anta Diop, Fann, Dakar</p>
                    </div>
                </div>
                <a href={directions.href} target="_blank" rel="noopener noreferrer" className="st-btn st-btn--outline">
                    Itinéraire sur Google Maps
                    <ExternalLink size={16} aria-hidden="true" />
                    <span className="sr-only"> (nouvel onglet)</span>
                </a>
            </div>
            <iframe
                className="talenta-contact-map__frame"
                src={map.href}
                title="Google Maps : avenue Cheikh Anta Diop, Fann, Dakar"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
            />
        </section>
    );
}
