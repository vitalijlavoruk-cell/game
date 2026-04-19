class InputAgent {
    constructor() {
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        this.onEnter = null;
        
        window.addEventListener('keydown', this.handleKeyDown.bind(this));
        window.addEventListener('mousedown', this.handlePointerDown.bind(this));
        window.addEventListener('touchstart', this.handlePointerDown.bind(this), {passive: false});
    }
    
    handleKeyDown(event) {
        if (event.key === 'Enter' && this.onEnter) {
            this.onEnter();
            return;
        }
        
        switch (event.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
                if (this.direction.y !== 1) this.nextDirection = { x: 0, y: -1 };
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                if (this.direction.y !== -1) this.nextDirection = { x: 0, y: 1 };
                break;
            case 'ArrowLeft':
            case 'a':
            case 'A':
                if (this.direction.x !== 1) this.nextDirection = { x: -1, y: 0 };
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                if (this.direction.x !== -1) this.nextDirection = { x: 1, y: 0 };
                break;
        }
    }
    
    handlePointerDown(event) {
        if (event.target.tagName === 'BUTTON') return;
        
        const clientX = event.clientX || (event.touches && event.touches[0].clientX);
        const clientY = event.clientY || (event.touches && event.touches[0].clientY);
        
        if (clientX === undefined) return;

        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const dx = clientX - centerX;
        const dy = clientY - centerY;
        
        if (Math.abs(dx) > Math.abs(dy)) {
            // Клик слева или справа
            if (dx > 0) {
                if (this.direction.x !== -1) this.nextDirection = { x: 1, y: 0 };
            } else {
                if (this.direction.x !== 1) this.nextDirection = { x: -1, y: 0 };
            }
        } else {
            // Клик сверху или снизу
            if (dy > 0) {
                if (this.direction.y !== -1) this.nextDirection = { x: 0, y: 1 };
            } else {
                if (this.direction.y !== 1) this.nextDirection = { x: 0, y: -1 };
            }
        }
    }
    
    getDirection() {
        this.direction = { ...this.nextDirection };
        return this.direction;
    }
    
    reset() {
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
    }
}
