// Глобальные классы загружаются из index.html

document.addEventListener('DOMContentLoaded', () => {
    // Инициализируем UIAgent
    const uiAgent = new UIAgent();
    
    // Инициализируем GameAgent
    const gameAgent = new GameAgent(uiAgent);
    
    // Настраиваем события кнопок
    const startHandler = () => {
        if (uiAgent.screens['main-menu'].classList.contains('active') || 
            uiAgent.screens['game-over-screen'].classList.contains('active')) {
            uiAgent.showScreen('hud');
            gameAgent.startGame();
        }
    };
    
    document.getElementById('btn-start').addEventListener('click', startHandler);
    document.getElementById('btn-restart').addEventListener('click', startHandler);
    
    // Поддержка Enter
    gameAgent.inputAgent.onEnter = startHandler;
    
    document.getElementById('btn-menu').addEventListener('click', () => {
        uiAgent.showScreen('main-menu');
        // Сцена может быть очищена или приостановлена
        gameAgent.stopGame();
        gameAgent.renderAgent.clearScene();
    });
});
