import React from 'react';
import Reveal from './Reveal';

const Projects: React.FC = () => {
    const projects = [
        {
            id: 1,
            title: 'E-Commerce Platform',
            category: 'Commerce',
            description: 'A scalable storefront with authentication, catalog management, checkout flow, and payment-ready architecture.',
            tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            link: '#',
            metric: 'Checkout focused'
        },
        {
            id: 2,
            title: 'Task Management App',
            category: 'SaaS',
            description: 'A collaborative workspace with team boards, real-time updates, priority states, and clean progress tracking.',
            tech: ['React', 'Express', 'Socket.io', 'PostgreSQL'],
            link: '#',
            metric: 'Realtime workflow'
        },
        {
            id: 3,
            title: 'AI Chat Interface',
            category: 'AI Product',
            description: 'A focused chat experience with authenticated sessions, message history, and an interface tuned for fast reading.',
            tech: ['React', 'AI API', 'Node.js', 'Firebase'],
            link: '#',
            metric: 'API integrated'
        }
    ];

    return (
        <section id="projects" className="projects section-spacing">
            <div className="section-container">
                <Reveal>
                    <span className="section-kicker">Selected work</span>
                    <h2 className="section-title">Interfaces built for clarity, conversion, and momentum.</h2>
                </Reveal>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <Reveal
                            key={project.id}
                            className="project-card"
                            delay={140 + index * 120}
                        >
                            <div className="project-header">
                                <span>{project.category}</span>
                                <h3>{project.title}</h3>
                            </div>

                            <p className="project-description">{project.description}</p>

                            <div className="project-tech">
                                {project.tech.map((tech) => (
                                    <span key={tech} className="tech-badge">{tech}</span>
                                ))}
                            </div>

                            <div className="project-footer">
                                <a href={project.link} className="project-link">View Project</a>
                                <span className="project-metric">{project.metric}</span>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
