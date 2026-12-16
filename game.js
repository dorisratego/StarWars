// 1. The canvas
var canvas = document.getElementById("gameCanvas");
var ctx = canvas.getContext("2d");

// 2. Variables
var basketX = 175;
var basketY = 370;
var basketWidth = 50;
var basketHeight = 20;

var starX = 200;
var starY = 0;
var starSize = 20;

var score = 0;

// 3. Move the basket
document.addEventListener("keydown", function(event) {
  if (event.key === "ArrowLeft") {
    basketX -= 15;
  }
  if (event.key === "ArrowRight") {
    basketX += 15;
  }
  // keep the basket inside the canvas
  if (basketX < 0) {
    basketX = 0;
  }
  if (basketX > 400 - basketWidth) {
    basketX = 400 - basketWidth;
  }
});

// Put the star back at the top, in a random column
function resetStar() {
  starY = 0;
  starX = Math.floor(Math.random() * (400 - starSize));
}

// 4. The game loop
function updateGame() {
  ctx.clearRect(0, 0, 400, 400);

  ctx.fillStyle = "saddlebrown";
  ctx.fillRect(basketX, basketY, basketWidth, basketHeight);

  ctx.fillStyle = "gold";
  ctx.fillRect(starX, starY, starSize, starSize);

  starY += 3;

  // 5. The star hit the floor
  if (starY > 400) {
    resetStar();
  }

  // Extra: collision detection
  if (starX < basketX + basketWidth &&
      starX + starSize > basketX &&
      starY < basketY + basketHeight &&
      starY + starSize > basketY) {
    score += 1;
    resetStar();
  }

  // Extra: show the score
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 25);

  requestAnimationFrame(updateGame);
}

updateGame();
