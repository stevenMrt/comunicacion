class EasterEggs {
    constructor() {
        this.konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
        this.konamiIndex = 0;
        this.matrixMode = false;
        this.secretGame = false;
        
        this.initializeEasterEggs();
    }
    
    initializeEasterEggs() {
        // Konami Code
        document.addEventListener('keydown', (e) => this.checkKonamiCode(e.keyCode));
        
        // Secret clicks
        let clickCount = 0;
        document.querySelector('.nav-logo').addEventListener('click', () => {
            clickCount++;
            if (clickCount === 5) {
                this.activateSecretMode();
                clickCount = 0;
            }
        });
        
        // Date-based effects
        this.checkSpecialDates();
        
        // Hidden portal
        this.createHiddenPortal();
        
        // Sapa Caramelo game
        this.initializeSapaGame();
    }
    
    checkKonamiCode(keyCode) {
        if (keyCode === this.konamiCode[this.konamiIndex]) {
            this.konamiIndex++;
            if (this.konamiIndex === this.konamiCode.length) {
                this.activateKonamiMode();
                this.konamiIndex = 0;
            }
        } else {
            this.konamiIndex = 0;
        }
    }
    
    activateKonamiMode() {
        document.body.classList.add('konami-mode');
        
        // Matrix rain effect
        this.startMatrixRain();
        
        // Special message
        const message = document.createElement('div');
        message.className = 'konami-message';
        message.innerHTML = `
            <h2>🎮 MODO SECRETO ACTIVADO 🎮</h2>
            <p>¡Has desbloqueado el poder de la Sapa Caramelo!</p>
            <p>Todas las animaciones están en modo EXTREMO</p>
        `;
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.remove();
        }, 5000);
        
        // Extreme animations
        this.activateExtremeMode();
    }
    
    startMatrixRain() {
        const matrixCanvas = document.createElement('canvas');
        matrixCanvas.className = 'matrix-rain';
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
        document.body.appendChild(matrixCanvas);
        
        const ctx = matrixCanvas.getContext('2d');
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
        const charArray = chars.split('');
        const fontSize = 14;
        const columns = matrixCanvas.width / fontSize;
        const drops = [];
        
        for (let i = 0; i < columns; i++) {
            drops[i] = 1;
        }
        
        const draw = () => {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
            
            ctx.fillStyle = '#0f0';
            ctx.font = fontSize + 'px monospace';
            
            for (let i = 0; i < drops.length; i++) {
                const text = charArray[Math.floor(Math.random() * charArray.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                
                if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };
        
        const matrixInterval = setInterval(draw, 33);
        
        setTimeout(() => {
            clearInterval(matrixInterval);
            matrixCanvas.remove();
            document.body.classList.remove('konami-mode');
        }, 10000);
    }
    
    activateExtremeMode() {
        // Make all animations faster and more intense
        const style = document.createElement('style');
        style.textContent = `
            .konami-mode * {
                animation-duration: 0.3s !important;
                transition-duration: 0.1s !important;
            }
            .konami-mode .hero-title {
                animation: rainbow 0.5s infinite, shake 0.1s infinite;
            }
            .konami-mode .card:hover {
                transform: translateY(-30px) scale(1.2) rotate(10deg) !important;
            }
            @keyframes rainbow {
                0% { color: #ff0000; }
                16% { color: #ff8000; }
                33% { color: #ffff00; }
                50% { color: #00ff00; }
                66% { color: #0080ff; }
                83% { color: #8000ff; }
                100% { color: #ff0080; }
            }
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-2px); }
                75% { transform: translateX(2px); }
            }
        `;
        document.head.appendChild(style);
    }
    
    activateSecretMode() {
        // Disco mode
        document.body.classList.add('disco-mode');
        
        const disco = document.createElement('div');
        disco.className = 'disco-ball';
        disco.innerHTML = '🕺';
        document.body.appendChild(disco);
        
        setTimeout(() => {
            disco.remove();
            document.body.classList.remove('disco-mode');
        }, 8000);
    }
    
    checkSpecialDates() {
        const today = new Date();
        const month = today.getMonth() + 1;
        const day = today.getDate();
        
        // Christmas
        if (month === 12 && day === 25) {
            this.activateChristmasMode();
        }
        
        // New Year
        if (month === 1 && day === 1) {
            this.activateNewYearMode();
        }
        
        // Halloween
        if (month === 10 && day === 31) {
            this.activateHalloweenMode();
        }
    }
    
    activateChristmasMode() {
        document.body.classList.add('christmas-mode');
        this.createSnowfall();
    }
    
    createSnowfall() {
        for (let i = 0; i < 50; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.innerHTML = '❄️';
            snowflake.style.left = Math.random() * 100 + '%';
            snowflake.style.animationDelay = Math.random() * 3 + 's';
            snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
            document.body.appendChild(snowflake);
        }
    }
    
    createHiddenPortal() {
        // Create invisible portal in corner
        const portal = document.createElement('div');
        portal.className = 'hidden-portal';
        portal.style.position = 'fixed';
        portal.style.bottom = '10px';
        portal.style.left = '10px';
        portal.style.width = '20px';
        portal.style.height = '20px';
        portal.style.opacity = '0';
        portal.style.cursor = 'pointer';
        
        portal.addEventListener('click', () => {
            this.openSecretPortal();
        });
        
        document.body.appendChild(portal);
    }
    
    openSecretPortal() {
        const portal = document.createElement('div');
        portal.className = 'secret-portal';
        portal.innerHTML = `
            <div class="portal-content">
                <h3>🌀 Portal Secreto 🌀</h3>
                <p>Has encontrado el portal interdimensional de la Sapa Caramelo</p>
                <button onclick="this.parentElement.parentElement.remove()">Cerrar Portal</button>
            </div>
        `;
        document.body.appendChild(portal);
    }
    
    initializeSapaGame() {
        // Simple Sapa Caramelo jumping game
        let gameActive = false;
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'g' && e.ctrlKey && e.shiftKey) {
                if (!gameActive) {
                    this.startSapaGame();
                    gameActive = true;
                }
            }
        });
    }
    
    startSapaGame() {
        const gameContainer = document.createElement('div');
        gameContainer.className = 'sapa-game';
        gameContainer.innerHTML = `
            <div class="game-area">
                <div class="sapa-player">🐸</div>
                <div class="game-score">Puntos: <span id="gameScore">0</span></div>
                <div class="game-instructions">
                    Presiona ESPACIO para saltar<br>
                    Evita los obstáculos<br>
                    ESC para salir
                </div>
            </div>
        `;
        document.body.appendChild(gameContainer);
        
        let score = 0;
        let gameRunning = true;
        const sapa = gameContainer.querySelector('.sapa-player');
        let sapaBottom = 50;
        
        const gameLoop = setInterval(() => {
            if (!gameRunning) {
                clearInterval(gameLoop);
                return;
            }
            
            score++;
            document.getElementById('gameScore').textContent = score;
            
            // Simple gravity
            if (sapaBottom > 50) {
                sapaBottom -= 5;
                sapa.style.bottom = sapaBottom + 'px';
            }
        }, 50);
        
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && gameRunning) {
                e.preventDefault();
                sapaBottom = Math.min(sapaBottom + 50, 200);
                sapa.style.bottom = sapaBottom + 'px';
            }
            
            if (e.code === 'Escape') {
                gameRunning = false;
                gameContainer.remove();
            }
        });
    }
}

// Initialize easter eggs
document.addEventListener('DOMContentLoaded', () => {
    new EasterEggs();
});