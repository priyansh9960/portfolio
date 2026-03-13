import React from 'react';
import Sky from './Sky';
import Hearts from './Hearts';

interface PageProps {
    onNext: () => void;
}

const Page1: React.FC<PageProps> = ({ onNext }) => {
    return (
        <>
            <Sky />
            
            <div className="content-container">
                <h1 className="glow-text fade-in-up">Hey there, beautiful...</h1>
                <p className="fade-in-up delay-1">Today is a very special day. Do you know why?</p>
                <p className="fade-in-up delay-2">Maybe the stars are shining a little brighter today.</p>
                
                <div className="flirty-box fade-in-up delay-3">
                    <p>"If you were a star, you'd be the one that outshines the moon. 😉"</p>
                </div>

                <button onClick={onNext} className="next-btn fade-in-up delay-4" style={{ cursor: 'pointer', border: 'none' }}>
                    Come closer... 💫
                </button>
            </div>

            <Hearts />
        </>
    );
};

export default Page1;
