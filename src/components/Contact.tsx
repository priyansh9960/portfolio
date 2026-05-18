import React from 'react';
import Reveal from './Reveal';

const Contact: React.FC = () => {
    const contacts = [
        { icon: 'EM', label: 'Email', value: 'priyanshsingh8382@gmail.com', link: 'mailto:priyanshsingh8382@gmail.com' },
        { icon: 'IN', label: 'LinkedIn', value: 'linkedin.com/in/priyanshu', link: 'https://www.linkedin.com/in/priyanshu-singh-72622324b/' },
        { icon: 'GH', label: 'GitHub', value: 'github.com/priyansh9960', link: 'https://github.com/priyansh9960' },
        { icon: 'TW', label: 'Twitter', value: '@priyanshu', link: 'https://twitter.com/priyanshu' }
    ];

    return (
        <section id="contact" className="contact section-spacing">
            <div className="section-container">
                <Reveal>
                    <span className="section-kicker">Contact</span>
                    <h2 className="section-title">Have a product idea or portfolio-ready project?</h2>
                </Reveal>

                <Reveal delay={120}>
                    <p className="contact-subtitle">
                        I am open to freelance projects, UI redesigns, and full-stack builds where thoughtful design and clean implementation both matter.
                    </p>
                </Reveal>

                <div className="contact-grid">
                    {contacts.map((contact, idx) => (
                        <Reveal
                            key={contact.label}
                            className="contact-card"
                            delay={160 + idx * 100}
                        >
                            <a href={contact.link}>
                                <div className="contact-icon">{contact.icon}</div>
                                <h3>{contact.label}</h3>
                                <p>{contact.value}</p>
                            </a>
                        </Reveal>
                    ))}
                </div>

                <Reveal className="cta-section" delay={300}>
                    <a className="btn btn-primary" href="mailto:priyanshsingh8382@gmail.com">Start a Project</a>
                </Reveal>

                <footer className="footer">
                    <p>&copy; 2026 Priyanshu Singh. Built with React and TypeScript.</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
