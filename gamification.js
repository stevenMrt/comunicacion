class GameSystem {
    constructor() {
        this.points = parseInt(localStorage.getItem('userPoints')) || 0;
        this.achievements = JSON.parse(localStorage.getItem('achievements')) || [];
        this.visitedPages = JSON.parse(localStorage.getItem('visitedPages')) || [];
        this.readingTime = 0;
        this.startTime = Date.now();
        
        this.createUI();
        this.trackPage();
        this.startReadingTimer();
        this.checkAchievements();
    }
    
    createUI() {
        // Points Display
        const pointsDisplay = document.createElement('div');
        pointsDisplay.className = 'points-display';
        pointsDisplay.innerHTML = `
            <div class="points-icon">⭐</div>
            <span class="points-text">${this.points} pts</span>
        `;
        document.body.appendChild(pointsDisplay);
        
        // Achievement Notification
        this.achievementNotification = document.createElement('div');
        this.achievementNotification.className = 'achievement-notification';
        document.body.appendChild(this.achievementNotification);
        
        // Progress Bar
        const progressBar = document.createElement('div');
        progressBar.className = 'reading-progress';
        progressBar.innerHTML = '<div class="progress-fill"></div>';
        document.body.appendChild(progressBar);
        
        this.updateProgressBar();
    }
    
    trackPage() {
        const currentPage = window.location.pathname;
        if (!this.visitedPages.includes(currentPage)) {
            this.visitedPages.push(currentPage);
            this.addPoints(10, 'Página explorada');
            localStorage.setItem('visitedPages', JSON.stringify(this.visitedPages));
        }
    }
    
    addPoints(amount, reason) {
        this.points += amount;
        localStorage.setItem('userPoints', this.points);
        
        // Update display
        const pointsText = document.querySelector('.points-text');
        if (pointsText) {
            pointsText.textContent = `${this.points} pts`;
            pointsText.style.animation = 'pointsGain 0.5s ease';
        }
        
        // Show notification
        this.showNotification(`+${amount} pts - ${reason}`);
    }
    
    showNotification(message) {
        this.achievementNotification.textContent = message;
        this.achievementNotification.classList.add('show');
        setTimeout(() => {
            this.achievementNotification.classList.remove('show');
        }, 3000);
    }
    
    unlockAchievement(id, name, description) {
        if (!this.achievements.includes(id)) {
            this.achievements.push(id);
            localStorage.setItem('achievements', JSON.stringify(this.achievements));
            this.showNotification(`🏆 Logro desbloqueado: ${name}`);
            this.addPoints(50, 'Logro conseguido');
        }
    }
    
    checkAchievements() {
        if (this.visitedPages.length >= 3) {
            this.unlockAchievement('explorer', 'Explorador', 'Visita 3 páginas diferentes');
        }
        if (this.points >= 100) {
            this.unlockAchievement('collector', 'Coleccionista', 'Consigue 100 puntos');
        }
        if (this.readingTime > 300000) { // 5 minutos
            this.unlockAchievement('reader', 'Lector Dedicado', 'Lee durante 5 minutos');
        }
    }
    
    startReadingTimer() {
        setInterval(() => {
            this.readingTime += 1000;
            this.checkAchievements();
        }, 1000);
    }
    
    updateProgressBar() {
        window.addEventListener('scroll', () => {
            const scrolled = (window.pageYOffset / (document.body.scrollHeight - window.innerHeight)) * 100;
            const progressFill = document.querySelector('.progress-fill');
            if (progressFill) {
                progressFill.style.width = scrolled + '%';
            }
            
            if (scrolled > 80) {
                this.addPoints(5, 'Lectura completa');
            }
        });
    }
}

// Initialize game system
document.addEventListener('DOMContentLoaded', () => {
    new GameSystem();
});