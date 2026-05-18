import React, { useState } from 'react';

type SectionName = 'home' | 'about' | 'projects' | 'skills' | 'contact';

interface NavbarProps {
    scrollToSection: (section: SectionName) => void;
}

const navItems: Array<{ label: string; section: SectionName }> = [
    { label: 'Home', section: 'home' },
    { label: 'About', section: 'about' },
    { label: 'Work', section: 'projects' },
    { label: 'Skills', section: 'skills' },
    { label: 'Contact', section: 'contact' }
];

const Navbar: React.FC<NavbarProps> = ({ scrollToSection }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleNavClick = (section: SectionName) => {
        scrollToSection(section);
        setIsOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <button className="nav-brand" onClick={() => handleNavClick('home')} aria-label="Go to home">
                    <span className="brand-mark">PS</span>
                    <span>
                        <strong>Priyanshu Singh</strong>
                        <small>Full Stack Developer</small>
                    </span>
                </button>

                <button
                    className={`nav-toggle ${isOpen ? 'is-open' : ''}`}
                    onClick={() => setIsOpen((current) => !current)}
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <ul className={`nav-menu ${isOpen ? 'is-open' : ''}`}>
                    {navItems.map((item) => (
                        <li key={item.section}>
                            <button onClick={() => handleNavClick(item.section)}>{item.label}</button>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
