import { memo } from 'react';

import Hero from './Hero.jsx';
import Piliers from './Piliers.jsx';
import Categories from './Categories.jsx';
import FeaturedProjects from './FeaturedProjects.jsx';
import Parcours from './Parcours.jsx';
import FeaturedTalents from './FeaturedTalents.jsx';
import FeaturedTraining from './FeaturedTraining.jsx';
import Confiance from './Confiance.jsx';
import OffresApercu from './OffresApercu.jsx';
import Partners from './Partners.jsx';
import FAQ from './FAQ.jsx';
import CTA from './CTA.jsx';
import SectionWrapper from '@/components/ui/SectionWrapper.jsx';

// Page d'accueil recentrée sur le MVP avec animations d'apparition.
const Home = memo(function Home() {
    return (
        <>
            {/* Le Hero s'affiche immédiatement sans attendre le scroll */}
            <Hero />

            <SectionWrapper>
                <Piliers />
            </SectionWrapper>

            <div className="space-y-24 pb-20 pt-16">
                <SectionWrapper>
                    <FeaturedProjects />
                </SectionWrapper>

                <SectionWrapper>
                    <Parcours />
                </SectionWrapper>

                <SectionWrapper>
                    <Categories />
                </SectionWrapper>
            </div>

            <SectionWrapper>
                <Confiance />
            </SectionWrapper>

            <div className="space-y-24 py-20">
                <SectionWrapper>
                    <FeaturedTalents />
                </SectionWrapper>

                <SectionWrapper>
                    <FeaturedTraining />
                </SectionWrapper>

                <SectionWrapper>
                    <OffresApercu />
                </SectionWrapper>

                <SectionWrapper>
                    <Partners />
                </SectionWrapper>

                <SectionWrapper>
                    <FAQ />
                </SectionWrapper>

                <SectionWrapper>
                    <CTA />
                </SectionWrapper>
            </div>
        </>
    );
});

export default Home;