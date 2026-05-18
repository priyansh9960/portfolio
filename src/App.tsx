import React, { useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import SciFiBackground from './components/SciFiBackground';
import MobileExperience from './components/MobileExperience';

type SectionName = 'home' | 'about' | 'projects' | 'skills' | 'contact';

const App: React.FC = () => {
    const homeRef = useRef<HTMLDivElement>(null);
    const aboutRef = useRef<HTMLDivElement>(null);
    const projectsRef = useRef<HTMLDivElement>(null);
    const skillsRef = useRef<HTMLDivElement>(null);
    const contactRef = useRef<HTMLDivElement>(null);

    const scrollToSection = (section: SectionName) => {
        const sectionMap = {
            home: homeRef,
            about: aboutRef,
            projects: projectsRef,
            skills: skillsRef,
            contact: contactRef
        };

        sectionMap[section].current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="app">
            <SciFiBackground />
            <Navbar scrollToSection={scrollToSection} />
            <MobileExperience />

            <div ref={homeRef} className="section">
                <Hero
                    onExplore={() => scrollToSection('projects')}
                    onContact={() => scrollToSection('contact')}
                />
            </div>

            <div ref={aboutRef} className="section">
                <About />
            </div>

            <div ref={projectsRef} className="section">
                <Projects />
            </div>

            <div ref={skillsRef} className="section">
                <Skills />
            </div>

            <div ref={contactRef} className="section">
                <Contact />
            </div>
        </div>
    );
};

export default App;
