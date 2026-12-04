// 충돌(Conflict) 실습용 스케치
// A, B 두 사람이 아래 background() 줄을 각자 다른 색으로 바꿔서 충돌을 만들어 본다
function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(201, 201, 201);

  fill(255);
  stroke(0);
  circle(mouseX, mouseY, 50);
}
