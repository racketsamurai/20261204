// 팀장 담당: 전체 흐름만 조립한다
function setup() {
  createCanvas(600, 400);
  setupEnemy();
}

function draw() {
  drawBackground(200,200,255);
  updatePlayer();
  drawPlayer();
  updateEnemy();
  drawEnemy();
}
