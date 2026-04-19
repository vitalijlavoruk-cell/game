class SnakeAgent {
    constructor(gridSize) {
        this.gridSize = gridSize;
        this.reset();
    }
    
    reset() {
        this.body = [
            { x: 0, y: 0 },
            { x: -1, y: 0 },
            { x: -2, y: 0 }
        ];
    }
    
    move(direction) {
        const head = this.body[0];
        const newHead = { x: head.x + direction.x, y: head.y + direction.y };
        
        this.body.unshift(newHead);
        // Мы не удаляем хвост здесь, он удаляется в GameAgent, если яблоко НЕ съедено
    }
    
    shrink() {
        this.body.pop(); // удаляем хвост (обычное движение)
    }
    
    shrinkExtra() {
        // Уменьшаем змейку, но не меньше чем до 3 сегментов
        if (this.body.length > 3) {
            this.body.pop();
        }
    }
    
    getHead() {
        return this.body[0];
    }
    
    checkCollision() {
        const head = this.getHead();
        
        // Столкновение со стенами (поля от -gridSize/2 до gridSize/2)
        const limit = Math.floor(this.gridSize / 2);
        if (head.x < -limit || head.x > limit || head.y < -limit || head.y > limit) {
            return true;
        }
        
        // Столкновение с самим собой
        for (let i = 1; i < this.body.length; i++) {
            if (head.x === this.body[i].x && head.y === this.body[i].y) {
                return true;
            }
        }
        
        return false;
    }
}
