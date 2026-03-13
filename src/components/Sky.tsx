import React, { useEffect, useState } from 'react';

const Sky: React.FC = () => {
    const [stars, setStars] = useState<React.ReactNode[]>([]);

    useEffect(() => {
        const numStars = 150;
        const newStars = [];
        for (let i = 0; i < numStars; i++) {
            const size = Math.random() * 3 + 1; // 1px to 4px
            const x = Math.random() * 100; // 0 to 100vw
            const y = Math.random() * 100; // 0 to 100vh
            const duration = Math.random() * 3 + 2; // 2s to 5s
            
            newStars.push(
                <div 
                    key={i} 
                    className="star" 
                    style={{
                        width: `${size}px`,
                        height: `${size}px`,
                        left: `${x}vw`,
                        top: `${y}vh`,
                        animationDuration: `${duration}s`
                    }}
                />
            );
        }
        setStars(newStars);
    }, []);

    return <div className="sky-container">{stars}</div>;
};

export default Sky;
