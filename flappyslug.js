// board
let board;
let boardWidth = 640;
let boardHeight = 360;
let context;

// bird
let birdWidth = 34;
let birdHeight = 24;
let birdX = boardWidth / 8;
let birdy = boardHeight / 2;
let birdImg;

let bird = {
    x: birdX,
    y: birdy,
    width: birdWidth,
    height: birdHeight,
};

// pillers
let pillerArray = [];
let pillerWidth = 64;
let pillerHeight = 512;
let pillerX = boardWidth;
let pillerY = 0;

let topPillerImg;
let bottomPillerImg;

// physicz
let velocityX = -2;
let velocityY = 0;
let gravity = 0.4;

let gameOver = false;
let gameStarted = false;
let score = 0;
let retryBtn;
let startBtn;
let bgm;
let endVideo;
let pillerInterval;

const endScore = 10;
let ending = false;

window.onload = function () {
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d");

    retryBtn = document.getElementById("retry");
    retryBtn.addEventListener("click", restartGame);

    startBtn = document.getElementById("start");
    startBtn.addEventListener("click", startGame);

    // load images
    birdImg = new Image();
    birdImg.src = "./flappyyy shi ref gng.png";
    birdImg.onload = function () {
        context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
    };

    topPillerImg = new Image();
    topPillerImg.src = "./toppillar.png";

    bottomPillerImg = new Image();
    bottomPillerImg.src = "./bottompillar.png";

    requestAnimationFrame(update);
    document.addEventListener("keydown", movebird);

    // bg music
    bgm = document.getElementById("bgm");
    bgm.volume = 0.4;

    // endscene
    endVideo = document.getElementById("ending-video");
    endVideo.addEventListener("ended", finishEnding);
};

function update() {
    requestAnimationFrame(update);
    if (gameOver) {
        return;
    }
    if (!gameStarted) return;

    context.clearRect(0, 0, board.width, board.height);

    // bird
    velocityY += gravity;
    bird.y = Math.max(bird.y + velocityY, 0);
    context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);

    if (bird.y > board.height) {
        gameOver = true;
    }

    // pillers
    for (let i = 0; i < pillerArray.length; i++) {
        let piller = pillerArray[i];
        piller.x += velocityX;
        context.drawImage(piller.img, piller.x, piller.y, piller.width, piller.height);

        if (!piller.passed && bird.x > piller.x + piller.width) {
            score += 0.5;
            piller.passed = true;
        }

        if (detectCollision(bird, piller)) {
            gameOver = true;
        }
    }

    while (pillerArray.length > 0 && pillerArray[0].x < -pillerWidth) {
        pillerArray.shift();
    }

    // score
    context.fillStyle = "white";
    context.font = "45px sans-serif";
    context.fillText(score, 5, 45);

    if (score >= endScore && !gameOver) {
        startEnding();
        return;
    }

    if (gameOver) {
        context.fillText("Game Over", 5, 90);
        retryBtn.textContent = "RETRY";
        retryBtn.style.display = "block";
    }
}

function placePiller() {
    if (gameOver) {
        return;
    }

    let openingSpace = board.height / 3;
    let topEdge = 60 + Math.random() * (board.height - openingSpace - 120);
    let randomPillerY = topEdge - pillerHeight;

    let topPiller = {
        img: topPillerImg,
        x: pillerX,
        y: randomPillerY,
        width: pillerWidth,
        height: pillerHeight,
        passed: false,
    };
    pillerArray.push(topPiller);

    let bottomPiller = {
        img: bottomPillerImg,
        x: pillerX,
        y: randomPillerY + pillerHeight + openingSpace,
        width: pillerWidth,
        height: pillerHeight,
        passed: false,
    };
    pillerArray.push(bottomPiller);
}

function startGame() {
    if (gameStarted) return;
    gameStarted = true;
    startBtn.style.display = "none";
    pillerInterval = setInterval(placePiller, 1900);
    bgm.play();
}

function movebird(e) {
    if (!gameStarted) return;

    if (e.key === "Shift" && gameOver && !ending) {
        restartGame();
        return;
    }

    if (e.code == "Space" || e.code == "ArrowUp" || e.code == "KeyW") {
        e.preventDefault(); // stops spacebar from accidentally clicking focused buttons
        velocityY = -6;
    }
}

function detectCollision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function restartGame() {
    if (gameOver && !ending) {
        bird.y = birdy;
        velocityY = 0;
        pillerArray = [];
        score = 0;
        gameOver = false;
        ending = false;

        endVideo.pause();
        endVideo.currentTime = 0;
        endVideo.style.display = "none";

        retryBtn.textContent = "RETRY";
        retryBtn.style.display = "none";
    }
}

function startEnding() {
    gameOver = true;
    ending = true;
    endVideo.currentTime = 0;
    endVideo.style.display = "block";
    endVideo.play().catch((err) => {
        console.error("Video failed to play:", err);
        finishEnding();
    });
}

function finishEnding() {
    ending = false;
    retryBtn.textContent = "YOU WINnn!!!";
    retryBtn.style.display = "block";
}
