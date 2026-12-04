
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


window.onload = function() {
    board =document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d"); //used for drawing on boardd

    //flappy slug
    //context.fillStyle = "green";
    //context.fillRect(bird.x, bird.y, bird.width, bird.height);

    //img of tha bird
    birdImg = new Image();
    birdImg.src = ("./flappyyy shi ref gng.png");
    birdImg.onload = function() {
        context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
    }
}

