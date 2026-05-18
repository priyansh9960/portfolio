import React from 'react';
import Reveal from './Reveal';

const Skills: React.FC = () => {
    const skillCategories = [
        {
            name: 'Frontend',
            skills: [
                { name: 'React.js', level: 92 },
                { name: 'TypeScript', level: 86 },
                { name: 'Responsive UI', level: 90 }
            ]
        },
        {
            name: 'Backend',
            skills: [
                { name: 'Node.js', level: 84 },
                { name: 'Express.js', level: 82 },
                { name: 'MongoDB', level: 80 }
            ]
        },
        {
            name: 'Product Design',
            skills: [
                { name: 'Figma', level: 88 },
                { name: 'UI Systems', level: 86 },
                { name: 'Prototyping', level: 78 }
            ]
        },
        {
            name: 'Workflow',
            skills: [
                { name: 'Git', level: 84 },
                { name: 'Vite', level: 82 },
                { name: 'Firebase', level: 76 }
            ]
        }
    ];

    return (
        <section id="skills" className="skills section-spacing">
            <div className="section-container">
                <Reveal>
                    <span className="section-kicker">Capabilities</span>
                    <h2 className="section-title">A balanced toolkit for building modern digital products.</h2>
                </Reveal>

                <div className="skills-grid">
                    {skillCategories.map((category, idx) => (
                        <Reveal
                            key={category.name}
                            className="skill-category"
                            delay={120 + idx * 110}
                        >
                            <h3>{category.name}</h3>
                            <div className="skill-list">
                                {category.skills.map((skill) => (
                                    <div key={skill.name} className="skill-item">
                                        <div className="skill-row">
                                            <span>{skill.name}</span>
                                            <strong>{skill.level}%</strong>
                                        </div>
                                        <div
                                            className="skill-meter"
                                            style={{ '--level': `${skill.level}%` } as React.CSSProperties}
                                        >
                                            <span />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
