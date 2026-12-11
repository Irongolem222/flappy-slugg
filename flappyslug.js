
//board
let board;
let boardWidth = 640;
let boardHeight = 360;
let context;

//bird
let birdWidth = 34;
let birdHeight = 24;
let birdX = boardWidth/8;
let birdy = boardHeight/2;
let birdImg;


let bird = {
    x : birdX,
    y : birdy,
    width : birdWidth,
    height : birdHeight,
}

//pillers
let pillerArray = [];
let pillerWidth = 64;
let pillerHeight = 512;
let pillerX = boardWidth;
let pillerY = 0;

let topPiller;
let bottomPiller;



//phhysiczz
let velocityX = -2; //pipe moving leftttt <-
let velocityY = 0; //bird jump speeed
let gravity = 0.4;

let gameOver = false;
let gameStarted = false;
let score = 0;
let retryBtn;
let startBtn;
let bgm;

window.onload = function() {
    board =document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d"); //used for drawing on boardd
    retryBtn = document.getElementById("retry");
    retryBtn.addEventListener("click", restartGame);
    startBtn = document.getElementById("start");
    startBtn.addEventListener("click", startGame);

    //flappy slug
    //context.fillStyle = "green";
    //context.fillRect(bird.x, bird.y, bird.width, bird.height);

    //loadd images   

    //img of tha bird
    birdImg = new Image();
    birdImg.src = ("./flappyyy shi ref gng.png");
    birdImg.onload = function() {
        context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
        
    }

    topPillerImg = new Image();
    topPillerImg.src = ("./toppillar.png");
    bottomPillerImg = new Image();
    bottomPillerImg.src = ("./bottompillar.png");

    requestAnimationFrame(update);
    document.addEventListener("keydown", movebird);

    //bg muzzic
    bgm = document.getElementById("bgm");
    bgm.volume = 0.4;

}

function update() {
    requestAnimationFrame(update);
    if (gameOver){
        return;
    }
    if (!gameStarted) return;
    context.clearRect(0, 0, board.width, board.height);

    //bird
    velocityY += gravity;
    //bird.y += velocityY;
    bird.y = Math.max(bird.y + velocityY, 0); //why u going up??? stay downnn kiddoo!
    context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);

    if (bird.y > board.height) {
        gameOver = true;
    }

    //pillers
    for (let i = 0; i < pillerArray.length; i++) {
        let piller = pillerArray[i];
        piller.x += velocityX;
        context.drawImage(piller.img, piller.x, piller.y, piller.width, piller.height);

        if (!piller.passed && bird.x > piller.x + piller.width) {
            score += 0.5; // god there are 2 pillerrss soo half the score
            piller.passed = true;
        }

        if (detectCollision(bird, piller)) {
            gameOver = true;
        }
    }
    //pillers gather and make mess
    while (pillerArray.length > 0 && pillerArray[0].x < -pillerWidth ) {
        pillerArray.shift(); //removesss wastes pillers so htey dont gather and make a mess

    }


    //score
    context.fillStyle = "white";
    context.font = "45px sans-serif";
    context.fillText(score, 5, 45);

    if (gameOver) {
        context.fillText("Game Over", 5, 90);
        retryBtn.style.display = "block";
    }

}

function placePiller() {
    if( gameOver){
        return;
    }
     //shii so much mathhh
    let openingSpace = board.height/3;
    let topEdge = 60 + Math.random() * (board.height - openingSpace - 120);
    let randomPillerY = topEdge - pillerHeight;
 

     
    let topPiller = {
        img : topPillerImg,
        x :pillerX,
        y : randomPillerY,
        width : pillerWidth,
        height : pillerHeight,
        passed :false
    }

    pillerArray.push(topPiller);

    let bottomPiller = {
        img : bottomPillerImg,
        x: pillerX,
        y: randomPillerY + pillerHeight + openingSpace,
        width : pillerWidth,
        height : pillerHeight,
        passed : false

    }
    pillerArray.push(bottomPiller);
}

function startGame() {
    gameStarted = true;
    startBtn.style.display = "none";
    setInterval(placePiller, 1900);
    bgm.play();
}

function movebird(e) {
    if (!gameStarted) return;

    if (e.key === "Shift" && gameOver){
        restartGame();
        return;
    }

    if (e.code == "Space" || e.code == "ArrowUp" || e.code == "KeyW") {
        //jump
        velocityY = -6;

    }
} 

function detectCollision(a, b){
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y; 
}

//restart buttonn
function restartGame() {
if (gameOver) {
        bird.y = birdy;
        velocityY = 0;
        pillerArray = [];
        score = 0;
        gameOver = false;
        retryBtn.style.display = "none";
    }
}
    