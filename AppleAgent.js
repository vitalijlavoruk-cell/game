class AppleAgent {
    constructor(gridSize) {
        this.gridSize = gridSize;
        this.position = { x: 0, y: 0 };
    }
    
    spawn(snakeBody) {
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
        }
    }
}
