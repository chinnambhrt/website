'use client';

import Github from '@/assets/js/github-icon';
import Image from 'next/image';
import './style.scss';
import Content from '@/app/constants';
import Linkedin from '@/assets/js/linkedin-icon';
import WorkingIllustration from '../../assets/svg/working-illustration.svg'

const LandingSection = () => {

    const iconSize = 30;

    const imagePaths = [

    ];

    const onSocialButtonClick = (medium) => {

        switch (medium) {
            case 'github':
                window.open(Content.Landing.github_url);
                break;
            case 'linkedin':
                window.open(Content.Landing.linkedin_url);
                break;
            case 'resume':
                window.open(Content.Landing.resume_url);
                break;
            default:
                break;
        }
    }


    const ui = <section className="section landing-section" id="landing-section">

        <div className="section-wrapper flex-wrapper">

            <div className="section-content flex-item landing-left">

                <h1 className="hero-title">{Content.Landing.hero_title}</h1>
                <h1 className="hero-subtitle">
                    <span>{Content.Landing.hero_subtitle}</span>
                </h1>
                <p className="hero-description">
                    {Content.Landing.hero_description}
                </p>
                <div className="section-actions">

                    <button className="button text-button" title='github.com' onClick={() => onSocialButtonClick('github')}>
                        <span><Github size={iconSize} /></span>
                    </button>

                    <button className="button text-button" title='linkedin.com' onClick={() => onSocialButtonClick('linkedin')}>
                        <span><Linkedin size={iconSize} /></span>
                    </button>

                </div>

            </div>

            <div className="section-content flex-item flex-wrapper landing-right">

                <Image className="hero-image flex-item" src={WorkingIllustration} alt="hero" />

            </div>


        </div>

    </section>

    return ui;
};


export default LandingSection;