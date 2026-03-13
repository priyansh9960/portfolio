import React, { useEffect } from 'react';

const Flowers: React.FC = () => {
    useEffect(() => {
        const flowersContainer = document.getElementById('flowers-container');
        if (!flowersContainer) return;
        
        const flowerTypes = ['🌸', '🌺', '💮', '✨'];
        
        const interval = setInterval(() => {
            const flower = document.createElement('div');
            flower.classList.add('flower');
            flower.innerHTML = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
            
            const x = Math.random() * 100;
            const duration = Math.random() * 5 + 4; // 4s to 9s
            const size = Math.random() * 0.5 + 0.8; // 0.8 to 1.3 scale
            
            flower.style.left = `${x}vw`;
            flower.style.animationDuration = `${duration}s`;
            flower.style.transform = `scale(${size})`;
            
            flowersContainer.appendChild(flower);
            
            setTimeout(() => {
                if (flowersContainer.contains(flower)) {
                    flower.remove();
                }
            }, duration * 1000);
            
        }, 400); // New flower every 400ms
        
        return () => clearInterval(interval);
    }, []);

    return <div id="flowers-container"></div>;
};

export default Flowers;
