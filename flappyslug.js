
//board
let board;
let boardWidth = 360;
let boardHeight = 640;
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
window.onload = function() {
    board =document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d"); //used for drawing on boardd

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
    setInterval(placePiller, 1500); // approx 1.5 s
    document.addEventListener("keydown", movebird);

}

function update() {
    requestAnimationFrame(update);
    context.clearRect(0, 0, board.width, board.height);

    //bird
    velocityY += gravity;
    bird.y += velocityY;
    context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);

    //pillers
    for (let i = 0; i < pillerArray.length; i++) {
        let piller = pillerArray[i];
        piller.x += velocityX;
        context.drawImage(piller.img, piller.x, piller.y, piller.width, piller.height);
    }
}

function placePiller() {
     //shii so much mathhh
    let randomPillerY = pillerY - pillerHeight/4 - Math.random()*(pillerHeight/2);
    let openingSpace = board.height/4;
 

     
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

function movebird(e) {
    if (e.code == "Space" || e.code == "ArrowUp" || e.code == "keyW") {
        //jump
        velocityY = -6;
    }
} 
