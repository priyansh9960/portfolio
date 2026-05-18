import React from 'react';
import ProfilePhoto from './ProfilePhoto';

const projects = [
    {
        code: 'M01',
        title: 'Commerce System',
        text: 'Auth, catalog, cart, checkout, and payment-ready flows for a scalable storefront.',
        stack: ['React', 'Node', 'MongoDB']
    },
    {
        code: 'M02',
        title: 'Task Workspace',
        text: 'Realtime team boards with progress states, priorities, and collaborative task flows.',
        stack: ['React', 'Express', 'Socket.io']
    },
    {
        code: 'M03',
        title: 'AI Chat UI',
        text: 'Authenticated chat experience with history, fast reading patterns, and API integration.',
        stack: ['React', 'AI API', 'Firebase']
    }
];

const skills = [
    'React',
    'TypeScript',
    'Node.js',
    'MongoDB',
    'Figma',
    'UI Systems',
    'Responsive UI',
    'Firebase'
];

const stats = [
    { value: '2+', label: 'Years' },
    { value: '15+', label: 'Builds' },
    { value: '10+', label: 'Clients' }
];

const contacts = [
    { code: 'EM', label: 'Email', value: 'priyanshsingh8382@gmail.com', link: 'mailto:priyanshsingh8382@gmail.com' },
    { code: 'PH', label: 'Phone', value: '+91 8767152133', link: 'tel:+918767152133' },
    { code: 'IN', label: 'LinkedIn', value: 'linkedin.com/in/priyanshu', link: 'https://www.linkedin.com/in/priyanshu-singh-72622324b/' },
    { code: 'GH', label: 'GitHub', value: 'github.com/priyansh9960', link: 'https://github.com/priyansh9960' }
];

type MobilePanelId = 'mobile-home' | 'mobile-work' | 'mobile-skills' | 'mobile-contact';

const MobileExperience: React.FC = () => {
    const scrollToPanel = (panelId: MobilePanelId) => {
        document.getElementById(panelId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <main className="mobile-experience">
            <header className="mobile-os-header">
                <button className="mobile-brand-chip" type="button" onClick={() => scrollToPanel('mobile-home')}>
                    <span>PS</span>
                    <strong>Priyanshu</strong>
                </button>
                <div className="mobile-status">
                    <span />
                    Available
                </div>
            </header>

            <section id="mobile-home" className="mobile-hero-card">
                <div className="mobile-orbit" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                </div>

                <p className="mobile-kicker">Mobile command deck</p>
                <ProfilePhoto variant="mobile" />
                <h1>Full Stack Developer and UI/UX Designer</h1>
                <p>
                    I design and build responsive web products with clean interfaces, reliable APIs, and a sharp product feel.
                </p>

                <div className="mobile-actions">
                    <button type="button" onClick={() => scrollToPanel('mobile-work')}>View Work</button>
                    <a href="mailto:priyanshsingh8382@gmail.com">Hire Me</a>
                </div>
            </section>

            <section className="mobile-stat-strip" aria-label="Portfolio stats">
                {stats.map((stat) => (
                    <div key={stat.label}>
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                    </div>
                ))}
            </section>

            <section id="mobile-work" className="mobile-panel">
                <div className="mobile-section-head">
                    <span>01</span>
                    <h2>Selected Missions</h2>
                </div>

                <div className="mobile-project-list">
                    {projects.map((project) => (
                        <article className="mobile-project-card" key={project.code}>
                            <span>{project.code}</span>
                            <h3>{project.title}</h3>
                            <p>{project.text}</p>
                            <div>
                                {project.stack.map((item) => (
                                    <small key={item}>{item}</small>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section id="mobile-skills" className="mobile-panel">
                <div className="mobile-section-head">
                    <span>02</span>
                    <h2>Core Signals</h2>
                </div>

                <div className="mobile-skill-grid">
                    {skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                    ))}
                </div>
            </section>

            <section id="mobile-contact" className="mobile-transmission">
                <span>03</span>
                <h2>Start a Build</h2>
                <p>Open for freelance projects, product UI redesigns, and full-stack web applications.</p>

                <div className="mobile-contact-list">
                    {contacts.map((contact) => (
                        <a href={contact.link} key={contact.label}>
                            <strong>{contact.code}</strong>
                            <span>
                                <small>{contact.label}</small>
                                {contact.value}
                            </span>
                        </a>
                    ))}
                </div>
            </section>

            <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
                <button type="button" onClick={() => scrollToPanel('mobile-home')}>Home</button>
                <button type="button" onClick={() => scrollToPanel('mobile-work')}>Work</button>
                <button type="button" onClick={() => scrollToPanel('mobile-skills')}>Skills</button>
                <button type="button" onClick={() => scrollToPanel('mobile-contact')}>Contact</button>
            </nav>
        </main>
    );
};

export default MobileExperience;
