import Hero from './Hero';
import Mission from './Mission';
import Vision from './Vision';
import Values from './Values';
import History from './History';
import Timeline from './Timeline';
import Team from './Team';
import Partners from './Partners';
import CTA from './CTA';

export default function About() {
    return (
        <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
            <Hero />

            <section
                className="relative z-10 mx-auto -mt-8 grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"
                aria-label="Notre mission et notre vision"
            >
                <Mission />
                <Vision />
            </section>

            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                <Values />
            </section>

            <History />
            <Timeline />

            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                <Team />
                <div className="mt-16 border-t border-slate-200 pt-12 dark:border-slate-800">
                    <Partners />
                </div>
            </section>

            <CTA />
        </div>
    );
}