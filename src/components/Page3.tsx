import React from 'react';
import Sky from './Sky';
import Hearts from './Hearts';
import Flowers from './Flowers';

const Page3: React.FC = () => {
    return (
        <div className="page-3-body" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Sky />
            
            <div className="final-container">
                <h1 className="glow-text big-text fade-in-up">Happy Birthday...</h1>
                <h2 className="glow-text rainbow-text fade-in-up delay-1">Vaishnavi! 🎉✨</h2>

                <div className="flirty-box glass-box fade-in-up delay-2">
                    <p>"Are you a magician? Because whenever I look at you, everyone else disappears."</p>
                    <p className="small-text">- Your secret admirer 🤫💖</p>
                </div>

                <div className="hints border-glow fade-in-up delay-3">
                    <h3>Here are some hints about me...</h3>
                    <ul>
                        <li>I'm always smiling when you are around.</li>
                        <li>You might have caught me looking at you a couple of times.</li>
                        <li>I really, really love your vibe. 😊</li>
                    </ul>
                </div>
                
                <p className="fade-in-up delay-4 outro">Have the most amazing day ever! The world is better with you in it.</p>
            </div>

            <Hearts />
            <Flowers />
        </div>
    );
};

export default Page3;
