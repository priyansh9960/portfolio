import React from 'react';
import Sky from './Sky';
import Flowers from './Flowers';

interface PageProps {
    onNext: () => void;
}

const Page2: React.FC<PageProps> = ({ onNext }) => {
    return (
        <div className="page-2-body" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Sky />
            
            <div className="garden-sky">
                <h1 className="glow-text">You light up the sky...</h1>
                <div className="flirty-box glass-box">
                    <p>"If I could rearrange the alphabet, I’d put 'U' and 'I' together... but ideally sitting in a garden like this."</p>
                </div>

                <div className="couple-image-container">
                    <img src="/assets/couple.png" alt="Couple sitting in a garden" className="couple-img" />
                </div>

                <p className="fade-in-up delay-2">I might be keeping a secret... but looking at this view, I can only think of one person with a smile as radiant as these stars.</p>

                <button onClick={onNext} className="next-btn fade-in-up delay-3" style={{ cursor: 'pointer', border: 'none' }}>
                    One last thing... 💖
                </button>
            </div>

            <Flowers />
        </div>
    );
};

export default Page2;
