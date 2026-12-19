import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
    return (
        <section
            aria-labelledby="about-cta"
            className="st-forest talenta-tisse talenta-tisse--foret rounded-[var(--talenta-panel-radius)] px-5 py-10 text-center sm:px-10 sm:py-12"
        >
            <h2 id="about-cta" className="font-display text-[clamp(1.75rem,3.4vw,2.9rem)] font-semibold leading-tight">
                Rejoignez la communauté créative
            </h2>
            <p className="mx-auto mt-3 max-w-[50ch] leading-relaxed text-[var(--talenta-opening-muted)]">
                Présentez votre projet, explorez les programmes ou échangez avec l’équipe.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                <Link to="/auth/register" className="st-btn st-btn--sun">
                    Créer un compte <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="st-btn st-btn--onforest">Nous contacter</Link>
            </div>
        </section>
    );
}
