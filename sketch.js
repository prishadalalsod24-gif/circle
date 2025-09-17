let x = [50, 150, 250]; // x positions
let y = [0, 0, 0];      // y positions

function setup() {
  createCanvas(300, 300);
}

function draw() {
  background(220);

  for (let i = 0; i < x.length; i++) {
    ellipse(x[i], y[i], 20, 20); // draw each dot
    y[i] += 2; // move each dot down
    if (y[i] > height) {
      y[i] = 0; // reset when reaching bottom
    }
  }
}
