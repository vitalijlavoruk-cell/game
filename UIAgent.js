class UIAgent {
    constructor() {
        this.screens = {
            'main-menu': document.getElementById('main-menu'),
            'hud': document.getElementById('hud'),
            'game-over-screen': document.getElementById('game-over-screen')
        };
        
        this.scoreElements = {
            'current': document.getElementById('current-score'),
            'final': document.getElementById('final-score')
        };
    }

    showScreen(screenId) {
        // Скрываем все экраны
        Object.values(this.screens).forEach(screen => {
            if(screen) screen.classList.remove('active');
        });
        
        // Показываем нужный
        if(this.screens[screenId]) {
            this.screens[screenId].classList.add('active');
        }
    }

    updateScore(score) {
        if(this.scoreElements['current']) {
            this.scoreElements['current'].innerText = score;
        }
    }

    showGameOver(finalScore) {
        if(this.scoreElements['final']) {
            this.scoreElements['final'].innerText = finalScore;
        }
        this.showScreen('game-over-screen');
    }
}
