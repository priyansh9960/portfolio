import React from 'react';
import Reveal from './Reveal';
import ProfilePhoto from './ProfilePhoto';
import heroArtwork from '../assets/hero.png';

interface HeroProps {
    onExplore: () => void;
    onContact: () => void;
}

const details = [
    { label: 'Role', value: 'Full Stack Developer' },
    { label: 'Design Focus', value: 'UI systems and product flows' },
    { label: 'Stack', value: 'React, TypeScript, Node.js' },
    { label: 'Availability', value: 'Freelance and product work' }
];

const highlights = [
    { value: '2+', label: 'Years building' },
    { value: '15+', label: 'Projects shipped' },
    { value: '10+', label: 'Client collaborations' }
];

const Hero: React.FC<HeroProps> = ({ onExplore, onContact }) => {
    return (
        <section id="home" className="hero">
            <div className="hero-grid-bg" aria-hidden="true" />

            <div className="hero-container">
                <div className="hero-copy">
                    <Reveal>
                        <span className="eyebrow">Designer portfolio</span>
                    </Reveal>

                    <Reveal delay={90}>
                        <h1 className="hero-title">Priyanshu Singh</h1>
                    </Reveal>

                    <Reveal delay={180}>
                        <p className="hero-subtitle">
                            Full Stack Developer and UI/UX Designer creating sharp, usable web experiences.
                        </p>
                    </Reveal>

                    <Reveal delay={270}>
                        <p className="hero-description">
                            I turn product ideas into responsive interfaces, reliable backends, and polished digital systems that feel fast, clear, and purposeful.
                        </p>
                    </Reveal>

                    <Reveal delay={360}>
                        <div className="hero-actions">
                            <button className="btn btn-primary" onClick={onExplore}>View Work</button>
                            <button className="btn btn-secondary" onClick={onContact}>Contact Me</button>
                        </div>
                    </Reveal>
                </div>

                <Reveal className="hero-visual" delay={220}>
                    <div className="profile-panel">
                        <div className="profile-topline">
                            <div className="avatar-mark">PS</div>
                            <div>
                                <p className="profile-name">Priyanshu Singh</p>
                                <p className="profile-role">MERN Stack + Product Design</p>
                            </div>
                        </div>

                        <div className="hero-portrait-row">
                            <ProfilePhoto />
                            <img src={heroArtwork} alt="Layered interface artwork" className="hero-artwork hero-artwork-compact" />
                        </div>

                        <div className="detail-stream" aria-label="Portfolio details">
                            {details.map((detail, index) => (
                                <div
                                    className="detail-row"
                                    key={detail.label}
                                    style={{ animationDelay: `${420 + index * 120}ms` }}
                                >
                                    <span>{detail.label}</span>
                                    <strong>{detail.value}</strong>
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>

            <Reveal className="hero-highlights" delay={520}>
                {highlights.map((highlight) => (
                    <div className="highlight-card" key={highlight.label}>
                        <strong>{highlight.value}</strong>
                        <span>{highlight.label}</span>
                    </div>
                ))}
            </Reveal>

            <div className="scroll-marker" aria-hidden="true">
                <span />
            </div>
        </section>
    );
};

export default Hero;
