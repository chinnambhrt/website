import './style.scss';

const LandingSection = () => {

    const ui = <section className="section landing-section" id="landing-section">

        <div className="section-wrapper flex-wrapper">

            <div className="section-content landing-left">

                <h1 className="hero-title">Welcome to the landing page</h1>
                <h1 className="hero-subtitle">
                    <span className="hero-subtitle-highlight">Web Developer</span> | <span className="hero-subtitle-highlight">Designer</span> | <span className="hero-subtitle-highlight">Freelancer</span>
                </h1>
                <p className="hero-description">
                    Hi, I&apos;m a web developer and this is my personal website. I&apos;m currently working on a few projects and I&apos;m also available for hire.
                    If you have any questions or would like to get in touch, please feel free to contact me. Thanks for visiting!
                </p>
                <div className="section-actions">

                    <button className="button">
                        Github
                    </button>

                    <button className="button">
                        LinkedIn
                    </button>

                </div>

            </div>

            <div className="section-content landing-right">

                <h2 className="section-title">About Me</h2>

            </div>


        </div>

    </section>

    return ui;
};


export default LandingSection;