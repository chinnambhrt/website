
import LandingSection from '@/components/landing-section';
import './page.scss';
import BrandsSection from '@/components/brands-section';
import ProjectSection from '@/components/project-section';

const Landing = () => {

    const ui = <>

        <LandingSection />

        <BrandsSection />

        <ProjectSection />

    </>

    return ui;

};

export default Landing;