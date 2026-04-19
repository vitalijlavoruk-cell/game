class BananaAgent {
    constructor(gridSize) {
        this.gridSize = gridSize;
        this.position = { x: -100, y: -100 }; // Вне экрана
        this.isActive = false;
    }
    
    spawn(snakeBody, applePos) {
        // Банан спавнится с вероятностью 30% после съедания яблока
        if (Math.random() > 0.3) {
            this.isActive = false;
            this.position = { x: -100, y: -100 };
            return;
        }
        
        const limit = Math.floor(this.gridSize / 2);
        let valid = false;
        
        while (!valid) {
            this.position = {
                x: Math.floor(Math.random() * (limit * 2 + 1)) - limit,
                y: Math.floor(Math.random() * (limit * 2 + 1)) - limit
            };
            
            valid = true;
            for (let segment of snakeBody) {
                if (this.position.x === segment.x && this.position.y === segment.y) {
                    valid = false;
                    break;
                }
            }
            if (this.position.x === applePos.x && this.position.y === applePos.y) {
                valid = false;
            }
        }
        this.isActive = true;
    }
}
