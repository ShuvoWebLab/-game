const canvas = document.getElementById("gamecanvas");
const ctx = canvas.getContext("2d");


// player
let player ={
    x:180,
    y:450,
    width:40,
    height:20,
    speed:5
}

// bullet 
let bullets = [];

// Enemy
let enemies = [];
let enemyspeed = 1;


// contrors
let keys = {};

document.addEventListener ("keydown", e =>{
    keys[e.key] = true;

    if(e.key === " "){
        bullets.push({x: player.x+18, y: player.y})
    }
})
document.addEventListener ("keyup", e =>{
    keys[e.key] = false;
    })

    // creat enemies
function createEnemy() {
    enemies.push({
        x: Math.random() *360,
        y: 0,
        width: 40,
        height: 20
    })
}
setInterval(createEnemy, 1000);

// update game 
function update() {
    // player move 
    if (keys["ArrowLeft"] && player.x > 0) player.x -=player.speed;
    if (keys["ArrowRight"] && player.x < 360) player.x +=player.speed;

    // bullets move 
    bullets.forEach(b => b.y -= 5);

    // enemies move
    enemies.forEach(e => e.y += enemyspeed);

    // collistion
    bullets.forEach ((b, bi) => {
    enemies.forEach ((e, ei) =>{
        if (
            b.x < e.x + e.width &&
            b.x + 5 > e.x &&
            b.y < e.y + e.height &&
            b.y + 10 > e.y
        ) {
            bullets.splice(bi, 1);
            enemies.splice(ei, 1);
            //   let score = 0;
            //   score += 10;
        }
    })

    })
}

// Draw Game 
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);


// player 
ctx.fillStyle = "lime"
ctx.fillRect (player.x, player.y, player.width, player.height);

// bullets
ctx.fillStyle = "yellow"
bullets.forEach (b => ctx.fillRect(b.x, b.y, 5, 10));

// enemies
ctx.fillStyle = "red"
enemies.forEach (e => ctx.fillRect(e.x, e.y, e.width, e.height));

// // score 
// ctx.fillStyle = "green"
// ctx.font = "20px Arial"
// ctx.fillText("Score:" + score, 10, 30);
}
// gameloop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop)
}

gameLoop();