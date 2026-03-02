// ============== NAVEGAÇÃO ==============
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// ============== Q-LEARNING AGENT ==============
class QLearningAgent {
    constructor() {
        this.qTable = new Map();
        this.learningRate = 0.15;
        this.discountFactor = 0.95;
        this.explorationRate = 1.0;
        this.minExplorationRate = 0.001;
        this.explorationDecay = 0.0005;
        this.episodes = 0;
    }

    getQValue(state, action) {
        const key = `${state},${action}`;
        return this.qTable.get(key) || 0;
    }

    updateQValue(state, action, reward, nextState) {
        const currentQ = this.getQValue(state, action);
        const maxNextQ = Math.max(
            this.getQValue(nextState, 0),
            this.getQValue(nextState, 1),
            this.getQValue(nextState, 2)
        );
        const newQ = currentQ + this.learningRate * (reward + this.discountFactor * maxNextQ - currentQ);
        this.qTable.set(`${state},${action}`, newQ);
        this.episodes = (this.episodes + 1) % 100000;
    }

    chooseAction(state) {
        const explorationRate = Math.max(
            this.minExplorationRate,
            this.explorationRate * Math.exp(-this.explorationDecay * this.episodes)
        );

        if (Math.random() < explorationRate) {
            return Math.floor(Math.random() * 3);
        } else {
            const q0 = this.getQValue(state, 0);
            const q1 = this.getQValue(state, 1);
            const q2 = this.getQValue(state, 2);
            
            // Adiciona pequeno ruído para quebrar empates
            const noise = () => Math.random() * 0.01;
            const actions = [
                { action: 0, value: q0 + noise() },
                { action: 1, value: q1 + noise() },
                { action: 2, value: q2 + noise() }
            ];
            
            actions.sort((a, b) => b.value - a.value);
            return actions[0].action;
        }
    }
}

// ============== GAME OBJECTS ==============
class Ball {
    constructor(x, y, size, speed) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.vx = -speed;
        this.vy = (Math.random() - 0.5) * speed;
        this.count = 0;
        this.lastHit = 0;
    }

    update(paddle, width, height) {
        this.count++;
        this.x += this.vx;
        this.y += this.vy;

        let hitWall = false;
        let scored = false;

        // Colisão com paredes laterais
        if (this.x - this.size / 2 <= 0) {
            scored = true;
            this.x = this.size / 2;
            this.vx *= -1;
        } else if (this.x + this.size / 2 >= width) {
            this.x = width - this.size / 2;
            this.vx *= -1;
        }

        // Colisão com teto/chão
        if (this.y - this.size / 2 <= 0) {
            this.y = this.size / 2;
            this.vy *= -1;
        } else if (this.y + this.size / 2 >= height) {
            this.y = height - this.size / 2;
            this.vy *= -1;
        }

        // Colisão com paddle
        let hit = false;
        if (this.y + this.size / 2 >= paddle.y - paddle.height / 2 &&
            this.y - this.size / 2 <= paddle.y + paddle.height / 2) {
            if (this.x - this.size / 2 <= paddle.x + paddle.width / 2 &&
                this.x + this.size / 2 >= paddle.x - paddle.width / 2) {
                if (this.count - this.lastHit >= 10) {
                    this.vx *= -1;
                    const hitPos = (this.y - paddle.y) / paddle.height - 0.5;
                    this.vy += hitPos * 2;
                    hit = true;
                    this.lastHit = this.count;
                }
            }
        }

        return { hit, scored };
    }

    draw(ctx) {
        ctx.fillStyle = '#10b981';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#10b981';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

class Paddle {
    constructor(x, y, width, height, speed) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.vel = 0;
    }

    update(canvasHeight) {
        this.y += this.vel;

        if (this.y - this.height / 2 <= 0) {
            this.y = this.height / 2;
        } else if (this.y + this.height / 2 >= canvasHeight) {
            this.y = canvasHeight - this.height / 2;
        }
    }

    draw(ctx, color = '#3b82f6') {
        ctx.fillStyle = color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        ctx.fillRect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);
        ctx.shadowBlur = 0;
    }
}

// ============== TRAINING LOGIC ==============
let agent = new QLearningAgent();
let trainingActive = false;
let trainingCanvas, trainingCtx;
let chartCanvas, chartCtx;
let scores = [];
let currentSimulation = 0;
let totalSimulations = 50000;
let simulationSpeed = 10;

function startTraining() {
    trainingActive = true;
    currentSimulation = 0;
    scores = [];
    totalSimulations = parseInt(document.getElementById('sim-count').value);
    simulationSpeed = parseInt(document.getElementById('sim-speed').value);

    document.getElementById('start-training-btn').style.display = 'none';
    document.getElementById('stop-training-btn').style.display = 'block';

    trainingCanvas = document.getElementById('training-canvas');
    trainingCtx = trainingCanvas.getContext('2d');
    chartCanvas = document.getElementById('chart-canvas');
    chartCtx = chartCanvas.getContext('2d');

    runTraining();
}

function stopTraining() {
    trainingActive = false;
    document.getElementById('start-training-btn').style.display = 'block';
    document.getElementById('stop-training-btn').style.display = 'none';
}

function runTraining() {
    if (!trainingActive || currentSimulation >= totalSimulations) {
        stopTraining();
        updateHomeStats();
        return;
    }

    for (let i = 0; i < simulationSpeed && currentSimulation < totalSimulations; i++) {
        simulateGame();
        currentSimulation++;
    }

    updateTrainingUI();
    drawChart();
    requestAnimationFrame(runTraining);
}

function simulateGame() {
    const paddle = new Paddle(20, trainingCanvas.height / 2, 10, 70, 6);
    const ball = new Ball(trainingCanvas.width / 2, trainingCanvas.height / 2, 20, 5);
    
    let score = 0;
    let frame = 0;
    let lastState = getState(ball, paddle);
    let lastAction = Math.floor(Math.random() * 3);
    let consecutiveHits = 0;

    while (score < 100 && frame < 5000) {
        frame++;

        if (frame % 3 === 0) {
            const state = getState(ball, paddle);
            
            // Calcula recompensa baseada no resultado
            let reward = 0;
            
            // Verifica se acertou a bola neste frame
            const paddleResult = ball.update(paddle, trainingCanvas.width, trainingCanvas.height);
            
            if (paddleResult.scored) {
                reward = -100;
            } else if (paddleResult.hit) {
                consecutiveHits++;
                reward = 100 + (consecutiveHits * 5); // Bonus por acertos consecutivos
            } else {
                // Recompensa por alinhamento
                const verticalError = Math.abs(ball.y - paddle.y);
                const maxError = trainingCanvas.height / 2;
                reward = 10 * (1 - verticalError / maxError);
                
                // Bonus se a bola está se aproximando
                if (ball.vx < 0 && ball.x < trainingCanvas.width / 2) {
                    reward += 5;
                }
            }
            
            agent.updateQValue(lastState, lastAction, reward, state);
            lastAction = agent.chooseAction(state);

            if (lastAction === 1) paddle.vel = -paddle.speed;
            else if (lastAction === 2) paddle.vel = paddle.speed;
            else paddle.vel = 0;

            lastState = state;
        } else {
            // Atualiza mesmo sem tomar ação
            paddle.update(trainingCanvas.height);
            const result = ball.update(paddle, trainingCanvas.width, trainingCanvas.height);
            
            if (result.hit) {
                score++;
                consecutiveHits++;
            }
            if (result.scored) {
                consecutiveHits = 0;
                break;
            }
        }
    }

    scores.push(score);

    // Draw occasionally
    if (currentSimulation % 10 === 0) {
        drawTrainingGame(paddle, ball, score);
    }
}

function getState(ball, paddle) {
    const ballX = Math.round((ball.x / trainingCanvas.width) * 15);
    const ballY = Math.round((ball.y / trainingCanvas.height) * 15);
    const paddleY = Math.round((paddle.y / trainingCanvas.height) * 15);
    const error = Math.round(((ball.y - paddle.y) / trainingCanvas.height) * 30);
    const ballVelY = ball.vy > 0 ? 1 : (ball.vy < 0 ? -1 : 0);
    return `${ballX},${error},${ballVelY}`;
}

function calculateReward(ball, paddle, score) {
    // Penalidade severa por perder
    if (ball.x - ball.size / 2 <= 0) return -100;
    
    // Recompensa grande por acertar a bola
    if (ball.x - ball.size / 2 <= paddle.x + paddle.width / 2 && 
        ball.y >= paddle.y - paddle.height / 2 && 
        ball.y <= paddle.y + paddle.height / 2) {
        return 100;
    }
    
    // Recompensa por estar alinhado verticalmente
    const verticalError = Math.abs(ball.y - paddle.y);
    const maxError = trainingCanvas.height / 2;
    const alignmentReward = 10 * (1 - verticalError / maxError);
    
    // Penalidade por estar longe
    const distanceError = Math.abs(ball.x - paddle.x);
    const distancePenalty = -5 * (distanceError / trainingCanvas.width);
    
    return alignmentReward + distancePenalty;
}

function drawTrainingGame(paddle, ball, score) {
    trainingCtx.fillStyle = '#0a0e1a';
    trainingCtx.fillRect(0, 0, trainingCanvas.width, trainingCanvas.height);

    paddle.draw(trainingCtx);
    ball.draw(trainingCtx);

    trainingCtx.fillStyle = '#ffffff';
    trainingCtx.font = '20px Segoe UI';
    trainingCtx.fillText(`Score: ${score}`, trainingCanvas.width - 120, 30);
}

function updateTrainingUI() {
    const progress = (currentSimulation / totalSimulations) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('progress-text').textContent = Math.round(progress) + '%';
    document.getElementById('progress-games').textContent = 
        `${currentSimulation.toLocaleString()} / ${totalSimulations.toLocaleString()} jogos`;
}

function drawChart() {
    if (scores.length < 10) return;

    chartCtx.fillStyle = '#0a0e1a';
    chartCtx.fillRect(0, 0, chartCanvas.width, chartCanvas.height);

    const recent = scores.slice(-100);
    const max = Math.max(...recent);
    const width = chartCanvas.width / recent.length;

    chartCtx.strokeStyle = '#3b82f6';
    chartCtx.lineWidth = 2;
    chartCtx.beginPath();

    for (let i = 0; i < recent.length; i++) {
        const x = i * width;
        const y = chartCanvas.height - (recent[i] / max) * (chartCanvas.height - 20);
        if (i === 0) chartCtx.moveTo(x, y);
        else chartCtx.lineTo(x, y);
    }

    chartCtx.stroke();
}

function updateHomeStats() {
    const total = scores.reduce((a, b) => a + b, 0);
    const avg = scores.length > 0 ? total / scores.length : 0;
    const best = scores.length > 0 ? Math.max(...scores) : 0;

    document.getElementById('total-games').textContent = scores.length.toLocaleString();
    document.getElementById('best-score').textContent = best;
    document.getElementById('avg-score').textContent = avg.toFixed(2);
}

// ============== GAME LOGIC ==============
let gameActive = false;
let gameCanvas, gameCtx;
let gamePaddle, gameBall;
let playerPaddle;
let iaScore = 0;
let playerScore = 0;

function startGame() {
    gameActive = !gameActive;
    
    if (gameActive) {
        document.getElementById('game-btn-text').textContent = '⏸️ Pausar Jogo';
        gameCanvas = document.getElementById('game-canvas');
        gameCtx = gameCanvas.getContext('2d');

        gamePaddle = new Paddle(20, gameCanvas.height / 2, 10, 70, 6);
        playerPaddle = new Paddle(gameCanvas.width - 20, gameCanvas.height / 2, 10, 70, 7);
        gameBall = new Ball(gameCanvas.width / 2, gameCanvas.height / 2, 20, 5);

        iaScore = 0;
        playerScore = 0;

        updateScoreUI();
        gameLoop();
    } else {
        document.getElementById('game-btn-text').textContent = '▶️ Continuar Jogo';
    }
}

function gameLoop() {
    if (!gameActive) return;

    // IA Action
    const state = getState(gameBall, gamePaddle);
    const action = agent.chooseAction(state);

    if (action === 1) gamePaddle.vel = -gamePaddle.speed;
    else if (action === 2) gamePaddle.vel = gamePaddle.speed;
    else gamePaddle.vel = 0;

    // Update
    gamePaddle.update(gameCanvas.height);
    playerPaddle.update(gameCanvas.height);
    
    const result = gameBall.update(gamePaddle, gameCanvas.width, gameCanvas.height);
    const playerResult = checkPlayerCollision();

    if (result.scored) {
        playerScore++;
        resetBall();
        updateScoreUI();
    }

    if (playerResult) {
        iaScore++;
        resetBall();
        updateScoreUI();
    }

    // Draw
    gameCtx.fillStyle = '#0a0e1a';
    gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

    // Center line
    gameCtx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    gameCtx.setLineDash([10, 10]);
    gameCtx.beginPath();
    gameCtx.moveTo(gameCanvas.width / 2, 0);
    gameCtx.lineTo(gameCanvas.width / 2, gameCanvas.height);
    gameCtx.stroke();
    gameCtx.setLineDash([]);

    gamePaddle.draw(gameCtx, '#3b82f6');
    playerPaddle.draw(gameCtx, '#8b5cf6');
    gameBall.draw(gameCtx);

    requestAnimationFrame(gameLoop);
}

function checkPlayerCollision() {
    if (gameBall.y + gameBall.size / 2 >= playerPaddle.y - playerPaddle.height / 2 &&
        gameBall.y - gameBall.size / 2 <= playerPaddle.y + playerPaddle.height / 2) {
        if (gameBall.x + gameBall.size / 2 >= playerPaddle.x - playerPaddle.width / 2 &&
            gameBall.x - gameBall.size / 2 <= playerPaddle.x + playerPaddle.width / 2) {
            if (gameBall.count - gameBall.lastHit >= 10) {
                gameBall.vx *= -1;
                const hitPos = (gameBall.y - playerPaddle.y) / playerPaddle.height - 0.5;
                gameBall.vy += hitPos * 2;
                gameBall.lastHit = gameBall.count;
                return false;
            }
        }
    }

    return gameBall.x + gameBall.size / 2 >= gameCanvas.width;
}

function resetBall() {
    gameBall.x = gameCanvas.width / 2;
    gameBall.y = gameCanvas.height / 2;
    gameBall.vx = (Math.random() > 0.5 ? 1 : -1) * 5;
    gameBall.vy = (Math.random() - 0.5) * 5;
}

function updateScoreUI() {
    document.getElementById('ia-score').textContent = iaScore;
    document.getElementById('player-score').textContent = playerScore;
}

// ============== CONTROLS ==============
document.addEventListener('keydown', (e) => {
    if (!playerPaddle) return;

    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        playerPaddle.vel = -playerPaddle.speed;
    } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        playerPaddle.vel = playerPaddle.speed;
    }
});

document.addEventListener('keyup', (e) => {
    if (!playerPaddle) return;

    if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || 
        e.key === 'w' || e.key === 'W' || e.key === 's' || e.key === 'S') {
        playerPaddle.vel = 0;
    }
});

// ============== FULLSCREEN ==============
function toggleFullscreen() {
    const gameContainer = document.querySelector('.game-container');
    
    if (!document.fullscreenElement) {
        if (gameContainer.requestFullscreen) {
            gameContainer.requestFullscreen();
        } else if (gameContainer.webkitRequestFullscreen) {
            gameContainer.webkitRequestFullscreen();
        } else if (gameContainer.msRequestFullscreen) {
            gameContainer.msRequestFullscreen();
        }
        document.getElementById('fullscreen-btn').innerHTML = '<span>⛶ Sair Tela Cheia</span>';
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
        document.getElementById('fullscreen-btn').innerHTML = '<span>⛶ Tela Cheia</span>';
    }
}

// Detecta mudança de fullscreen
document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) {
        document.getElementById('fullscreen-btn').innerHTML = '<span>⛶ Tela Cheia</span>';
    }
});

// Atalho F para fullscreen
document.addEventListener('keydown', (e) => {
    if (e.key === 'f' || e.key === 'F') {
        if (document.getElementById('play-page').classList.contains('active')) {
            e.preventDefault();
            toggleFullscreen();
        }
    }
});

// Initialize
updateHomeStats();