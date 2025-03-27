import './style.scss';
import Content from '@/app/constants';

const ProjectSection = () => {

    const ui = <section className="section projects-section">

        <div className="section-wrapper">

            <h3 className="section-title">
                Open Source Projects
            </h3>

            <div className="section-content flex-wrapper">

                {
                    Content.Projects.OpenSourceProjects.map((project, index) => <div className="card project-card flex-item" key={index}>

                        <div className="card-wrapper">

                            <div className="card-header project-card-header">
                                <img className='header-image' src={project.image || `https://picsum.photos/650/150?random=${index + 1}`} alt="Project" />
                            </div>

                            <div className="card-body">

                                <div className="card-title project-card-title">
                                    {project.name}
                                </div>

                                <div className="card-description project-card-description">
                                    {project.description}
                                </div>

                                <div className="card-tags project-tags">
                                    {
                                        project.tags.map((tag, index) => <span className="tag" key={index}>{tag}</span>)
                                    }
                                </div>

                            </div>

                        </div>

                        <div className="card-footer project-card-footer">
                            {/* <a href={project.url} target='_blank' className="project-card-link">View On Github</a> */}
                            <a href={`javascript:window.open('https://github.com/chinnambhrt)`} target='_blank' className="project-card-link">View On Github</a>
                        </div>

                    </div>)

                }

                <div className="view-all">
                    <a href="https://github.com/chinnambhrt" className="view-all-link">View All Projects</a>
                </div>

            </div>

        </div>

    </section>;


    return ui;

};


export default ProjectSection;