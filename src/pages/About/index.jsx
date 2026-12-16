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
        <div className="st-page min-h-screen pb-16 sm:pb-20">
            <Hero />
            <div className="st-shell talenta-about-intentions">
                <Mission />
                <Vision />
            </div>
            <Values />
            <History />
            <Timeline />
            <Team />

            <div className="st-shell mt-2 space-y-8">
                <Partners />
                <CTA />
            </div>
        </div>
    );
}
