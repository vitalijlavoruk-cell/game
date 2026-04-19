class GameAgent {
    constructor(uiAgent) {
        this.uiAgent = uiAgent;
        
        this.gridSize = 20; // 20x20 поле
        this.tickRate = 150; // мс на один шаг змейки
        
        this.renderAgent = new RenderAgent('game-container', this.gridSize);
        this.snakeAgent = new SnakeAgent(this.gridSize);
        this.appleAgent = new AppleAgent(this.gridSize);
        this.bananaAgent = new BananaAgent(this.gridSize);
        this.inputAgent = new InputAgent();
        
        this.score = 0;
        this.lastTickTime = 0;
        this.isRunning = false;
        this.animationFrameId = null;
        
        this.loop = this.loop.bind(this);
    }
    
    startGame() {
        this.score = 0;
        this.uiAgent.updateScore(this.score);
        
        this.snakeAgent.reset();
        this.inputAgent.reset();
        this.appleAgent.spawn(this.snakeAgent.body);
        this.bananaAgent.isActive = false;
        this.bananaAgent.position = {x: -100, y: -100};
        
        this.isRunning = true;
        this.lastTickTime = performance.now();
        
        if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = requestAnimationFrame(this.loop);
    }
    
    stopGame() {
        this.isRunning = false;
        if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
    }
    
    gameOver() {
        this.stopGame();
        this.uiAgent.showGameOver(this.score);
    }
    
    loop(timestamp) {
        if (!this.isRunning) return;
        
        if (timestamp - this.lastTickTime > this.tickRate) {
            this.tick();
            this.lastTickTime = timestamp;
        }
        
        // Рендер можно вызывать каждый кадр, чтобы в будущем добавить плавные интерполяции
        this.renderAgent.render(this.snakeAgent.body, this.appleAgent.position, this.bananaAgent.position);
        
        this.animationFrameId = requestAnimationFrame(this.loop);
    }
    
    tick() {
        const direction = this.inputAgent.getDirection();
        
        // Двигаем голову змейки
        this.snakeAgent.move(direction);
        
        // Проверяем столкновения со стенами/собой
        if (this.snakeAgent.checkCollision()) {
            this.gameOver();
            return;
        }
        
        const head = this.snakeAgent.getHead();
        
        // Проверяем яблоко
        if (head.x === this.appleAgent.position.x && head.y === this.appleAgent.position.y) {
            // Съели яблоко
            this.score += 10;
            this.uiAgent.updateScore(this.score);
            this.appleAgent.spawn(this.snakeAgent.body);
            
            // Пытаемся заспавнить банан
            this.bananaAgent.spawn(this.snakeAgent.body, this.appleAgent.position);
            
            // Меняем цвет змейки
            const randomColor = Math.floor(Math.random() * 16777215);
            this.renderAgent.updateSnakeColor(randomColor);
            
            // Хвост не удаляем, чтобы змейка выросла
        } else if (this.bananaAgent.isActive && head.x === this.bananaAgent.position.x && head.y === this.bananaAgent.position.y) {
            // Съели банан
            this.score += 15; // Даем немного больше очков за банан
            this.uiAgent.updateScore(this.score);
            
            // Уменьшаем змейку
            this.snakeAgent.shrinkExtra();
            
            this.bananaAgent.isActive = false;
            this.bananaAgent.position = {x: -100, y: -100};
            
            this.snakeAgent.shrink(); // Обычное движение
        } else {
            // Обычное движение
            this.snakeAgent.shrink();
        }
    }
}
