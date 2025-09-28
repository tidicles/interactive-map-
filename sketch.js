// Biblically-Accurate Angel with clickable eyes and 5 rooms

let currentRoom = "angel"; // start screen
let clickableEyes = []; // stores {x, y, r, room}
let roomNames = ["Attic", "Wine Cellar", "Library", "Balcony", "Laundry Room"];

function setup() {
  createCanvas(800, 800);
  angleMode(DEGREES);
  noFill();
  stroke(30);
  strokeWeight(1.6);
  background(20);
}

function draw() {
  if (currentRoom === "angel") {
    background(12);
    translate(width / 2, height / 2 + 30);
    clickableEyes = []; // reset each frame
    drawAngel();
  } else {
    drawRoom(currentRoom);
  }
}

// ---------------- Main Angel Drawing ----------------
function drawAngel() {
  let t = frameCount * 0.5;
  push();
  rotate(2 * sin(t * 0.3));

  // draw the ophanim (wheels with many eyes) behind
  push();
  scale(1.1);
  drawOphanim(-250, -60, 180, t * -0.4, 0);
  drawOphanim(250, -60, 180, t * 0.6, 12);
  pop();

  // wings
  for (let layer = 0; layer < 7; layer++) {
    push();
    let spread = 20 + layer * 12;
    let radius = 160 + layer * 20;
    let weight = map(layer, 0, 6, 0.8, 2.8);
    strokeWeight(weight);
    drawWingPair(spread, radius, layer * 6 - t * 0.8);
    pop();
  }

  // torso
  push();
  drawTorso();
  pop();

  // halo
  push();
  drawHalo(0, -220, 120, t * 0.8);
  pop();

  pop();

  // caption
  noStroke();
  fill(190);
  textAlign(CENTER);
  textSize(12);
  text("Biblically accurate (made with shapes)", 0, height / 2 - 12);
}

// ---------------------- helper parts ----------------------
function drawWingPair(spreadDeg, radius, rotateOffset = 0) {
  push();
  // left wing
  push();
  rotate(-spreadDeg + rotateOffset);
  translate(-30, 20);
  drawFeatherFan(radius, 12, -1);
  pop();
  // right wing
  push();
  rotate(spreadDeg - rotateOffset);
  translate(30, 20);
  scale(-1, 1);
  drawFeatherFan(radius, 12, -1);
  pop();
  pop();
}

function drawFeatherFan(radius, count, direction = 1) {
  push();
  for (let i = 0; i < count; i++) {
    let a = map(i, 0, count - 1, -70, 70);
    push();
    rotate(a);
    stroke(200, 180);
    line(0, 0, 0, -radius * 0.9);

    let featherLen = map(i, 0, count - 1, radius * 0.3, radius);
    let w = map(i, 0, count - 1, 8, 28);

    noFill();
    stroke(230, 200);
    for (let s = 0; s < 4; s++) {
      let off = map(s, 0, 3, 0, 12);
      ellipse(0, -featherLen + off, w + s * 6, featherLen * 0.6 + s * 6);
    }

    fill(24);
    noStroke();
    triangle(-w / 2, -featherLen + 6, w / 2, -featherLen + 6, 0, -featherLen - 12);
    noFill();
    stroke(200, 220);
    strokeWeight(0.8);
    pop();
  }
  pop();
}

// Torso + Eyes
function drawTorso() {
  push();
  strokeWeight(2);
  stroke(230);
  fill(18);
  ellipse(0, -40, 80, 36);

  for (let i = 0; i < 6; i++) {
    let w = 120 - i * 8;
    let h = 28;
    let y = -20 + i * 20;
    noFill();
    stroke(210);
    strokeWeight(map(i, 0, 5, 2.8, 0.7));
    arc(0, y, w, h, 180, 360);
  }

  // torso eyes mapped to 5 rooms
  for (let i = 0; i < 10; i++) {
    let y = -10 + i * 14;
    let xOffset = (i % 2 === 0 ? -18 : 18);
    drawAllSeeingEye(xOffset, y, 10 + (i % 3));

    if (currentRoom === "angel") {
      clickableEyes.push({
        x: width/2 + xOffset,
        y: height/2 + 30 + y,
        r: 10 + (i % 3),
        room: roomNames[i % roomNames.length] // map first 5 rooms
      });
    }
  }

  noFill();
  stroke(190);
  strokeWeight(2);
  ellipse(0, 120, 180, 80);
  pop();
}

// Halo
function drawHalo(cx, cy, r, rot) {
  push();
  translate(cx, cy);
  rotate(rot);
  strokeWeight(1.2);
  stroke(250, 220);
  for (let i = 0; i < 36; i++) {
    let a = i * 10;
    push();
    rotate(a);
    line(r, 0, r + 18, 0);
    pop();
  }
  strokeWeight(2.6);
  ellipse(0, 0, r * 2, r * 0.9);
  pop();
}

// All-seeing eye
function drawAllSeeingEye(x, y, size) {
  push();
  translate(x, y);
  strokeWeight(1);
  stroke(250);
  fill(8);
  ellipse(0, 0, size * 2.8, size * 1.2);
  noFill();
  stroke(220);
  ellipse(0, 0, size * 1.8, size * 0.9);
  fill(250);
  noStroke();
  ellipse(0, 0, size * 0.6, size * 0.6);
  noFill();
  stroke(180);
  ellipse(0, 0, size * 1.0, size * 0.5);
  pop();
}

// Ophanim with eyes mapped to 5 rooms
function drawOphanim(x, y, baseRadius = 120, rot = 0, startIndex = 0) {
  push();
  translate(x, y);
  rotate(rot);
  strokeWeight(1.4);

  let rings = 3;
  for (let r = 0; r < rings; r++) {
    let rad = baseRadius - r * 28;
    for (let s = 0; s < 12; s++) {
      push();
      rotate(s * (360 / 12));
      stroke(200, 160);
      line(0, 0, rad, 0);

      push();
      translate(rad, 0);
      drawAllSeeingEye(0, 0, 8 - r * 1.5);

      if (currentRoom === "angel") {
        clickableEyes.push({
          x: width/2 + x + rad * cos(s * 30 + rot),
          y: height/2 + 30 + y + rad * sin(s * 30 + rot),
          r: 8 - r * 1.5,
          room: roomNames[(startIndex + s + r*12) % roomNames.length] // cycle 5 rooms
        });
      }

      pop();
      pop();
    }
    noFill();
    stroke(230);
    ellipse(0, 0, rad * 2, rad * 2);
  }

  noFill();
  stroke(230);
  for (let i = 0; i < 6; i++) {
    ellipse(0, 0, baseRadius * 0.3 + i * 6, baseRadius * 0.08 + i * 4);
  }
  pop();
}

// ---------------- Room and click handling ----------------
function drawRoom(room) {
  background(50);
  fill(255);
  textSize(32);
  textAlign(CENTER, CENTER);
  text("You are in " + room, width/2, height/2);
}

function mousePressed() {
  if (currentRoom === "angel") {
    for (let eye of clickableEyes) {
      let d = dist(mouseX, mouseY, eye.x, eye.y);
      if (d < eye.r) {
        currentRoom = eye.room;
        break;
      }
    }
  } else {
    currentRoom = "angel"; // click anywhere in room to return
  }
}
