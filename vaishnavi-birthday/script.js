document.addEventListener('DOMContentLoaded', () => {
    createStars();
    createHearts();
});

function createStars() {
    const sky = document.querySelector('.sky-container');
    if(!sky) return;
    
    const numStars = 150;
    for (let i = 0; i < numStars; i++) {
        let star = document.createElement('div');
        star.classList.add('star');
        
        let size = Math.random() * 3 + 1; // 1px to 4px
        let x = Math.random() * 100; // 0 to 100vw
        let y = Math.random() * 100; // 0 to 100vh
        let duration = Math.random() * 3 + 2; // 2s to 5s
        
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${x}vw`;
        star.style.top = `${y}vh`;
        star.style.animationDuration = `${duration}s`;
        
        sky.appendChild(star);
    }
}

function createHearts() {
    const heartsContainer = document.getElementById('hearts-container');
    if(!heartsContainer) return;
    
    setInterval(() => {
        let heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '💖';
        
        let x = Math.random() * 100;
        let duration = Math.random() * 5 + 5; // 5s to 10s
        let size = Math.random() * 0.5 + 0.5; // 0.5 to 1 scale
        
        heart.style.left = `${x}vw`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.transform = `scale(${size})`;
        
        heartsContainer.appendChild(heart);
        
        // Remove after animation completes
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
        
    }, 600); // New heart every 600ms
}

function createFlowers() {
    const flowersContainer = document.getElementById('flowers-container');
    if(!flowersContainer) return;
    
    const flowerTypes = ['🌸', '🌺', '💮', '✨'];
    
    setInterval(() => {
        let flower = document.createElement('div');
        flower.classList.add('flower');
        flower.innerHTML = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
        
        let x = Math.random() * 100;
        let duration = Math.random() * 5 + 4; // 4s to 9s
        let size = Math.random() * 0.5 + 0.8; // 0.8 to 1.3 scale
        
        flower.style.left = `${x}vw`;
        flower.style.animationDuration = `${duration}s`;
        flower.style.transform = `scale(${size})`;
        
        flowersContainer.appendChild(flower);
        
        setTimeout(() => {
            flower.remove();
        }, duration * 1000);
        
    }, 400); // New flower every 400ms
}
