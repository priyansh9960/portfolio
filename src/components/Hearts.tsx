import React, { useEffect } from 'react';

const Hearts: React.FC = () => {
    useEffect(() => {
        const heartsContainer = document.getElementById('hearts-container');
        if (!heartsContainer) return;
        
        const interval = setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '💖';
            
            const x = Math.random() * 100;
            const duration = Math.random() * 5 + 5; // 5s to 10s
            const size = Math.random() * 0.5 + 0.5; // 0.5 to 1 scale
            
            heart.style.left = `${x}vw`;
            heart.style.animationDuration = `${duration}s`;
            heart.style.transform = `scale(${size})`;
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                if (heartsContainer.contains(heart)) {
                    heart.remove();
                }
            }, duration * 1000);
            
        }, 600);
        
        return () => clearInterval(interval);
    }, []);

    return <div id="hearts-container"></div>;
};

export default Hearts;
