import React, { useRef } from 'react';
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

type MobilePanelId = 'mobile-home' | 'mobile-work' | 'mobile-skills' | 'mobile-contact';

const MobileExperience: React.FC = () => {
    const deckRef = useRef<HTMLDivElement | null>(null);

    const scrollToPanel = (panelId: MobilePanelId) => {
        const panel = deckRef.current?.querySelector<HTMLElement>(`#${panelId}`);
        panel?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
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

            <div className="mobile-swipe-hint">Swipe sideways to explore all content</div>

            <div className="mobile-swipe-deck" ref={deckRef} aria-label="Swipeable portfolio content">
                <section id="mobile-home" className="mobile-screen">
                    <div className="mobile-hero-card">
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
                    </div>

                    <section className="mobile-stat-strip" aria-label="Portfolio stats">
                        {stats.map((stat) => (
                            <div key={stat.label}>
                                <strong>{stat.value}</strong>
                                <span>{stat.label}</span>
                            </div>
                        ))}
                    </section>
                </section>

                {projects.map((project, index) => (
                    <section
                        id={index === 0 ? 'mobile-work' : undefined}
                        className="mobile-screen"
                        key={project.code}
                    >
                        <article className="mobile-project-card mobile-swipe-card">
                            <span>{project.code}</span>
                            <h3>{project.title}</h3>
                            <p>{project.text}</p>
                            <div>
                                {project.stack.map((item) => (
                                    <small key={item}>{item}</small>
                                ))}
                            </div>
                        </article>
                    </section>
                ))}

                <section id="mobile-skills" className="mobile-screen">
                    <div className="mobile-panel mobile-swipe-card">
                        <div className="mobile-section-head">
                            <span>02</span>
                            <h2>Core Signals</h2>
                        </div>

                        <div className="mobile-skill-grid">
                            {skills.map((skill) => (
                                <span key={skill}>{skill}</span>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="mobile-contact" className="mobile-screen">
                    <div className="mobile-transmission mobile-swipe-card">
                        <span>03</span>
                        <h2>Start a Build</h2>
                        <p>Open for freelance projects, product UI redesigns, and full-stack web applications.</p>
                        <a href="mailto:priyanshsingh8382@gmail.com">priyanshsingh8382@gmail.com</a>
                    </div>
                </section>
            </div>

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
