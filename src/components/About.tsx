import React from 'react';
import Reveal from './Reveal';

const About: React.FC = () => {
    return (
        <section id="about" className="about section-spacing">
            <div className="section-container">
                <Reveal>
                    <span className="section-kicker">About</span>
                    <h2 className="section-title">Practical design thinking with production-ready engineering.</h2>
                </Reveal>

                <div className="about-content">
                    <div className="about-text">
                        <Reveal delay={120}>
                            <p>
                                I build interfaces that balance visual detail with day-to-day usability. My work combines frontend craft, backend structure, and design decisions that make products easier to understand.
                            </p>
                        </Reveal>

                        <Reveal delay={220}>
                            <p>
                                My core stack is React, TypeScript, Node.js, Express, and MongoDB. I enjoy shaping clean component systems, responsive layouts, API-backed workflows, and simple interaction patterns.
                            </p>
                        </Reveal>

                        <Reveal delay={320}>
                            <p>
                                As a freelancer, I focus on communication, reliable delivery, and making every screen feel intentional from the first interaction to the final handoff.
                            </p>
                        </Reveal>
                    </div>

                    <div className="about-stats">
                        <Reveal className="stat-box" delay={150}>
                            <h3>2+</h3>
                            <p>Years Experience</p>
                        </Reveal>
                        <Reveal className="stat-box" delay={250}>
                            <h3>15+</h3>
                            <p>Projects Completed</p>
                        </Reveal>
                        <Reveal className="stat-box" delay={350}>
                            <h3>10+</h3>
                            <p>Client Collaborations</p>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
