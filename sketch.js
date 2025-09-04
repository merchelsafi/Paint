// Project Title
// Your Name Merchel Safi
// Date 8/26/25
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"


//Declare variables here
let brushColor;
let strokes = 2
function setup() {
  //This function get run once at the start of the program
  createCanvas(450, 400);
  background(240);

  //initialize brushColor
  brushColor = color(0, 0, 0)

}

function drawColorPicker() {
  // write code to draw the color picker here:
  stroke(50, 0, 0)
  strokeWeight(2)
  fill('Blue')
  rect(0, 0, 50, 30)
  fill('green')
  rect(50, 0, 50, 30)
  fill('yellow')
  rect(100, 0, 50, 30)
  fill('orange')
  rect(150, 0, 50, 30)
  fill('red')
  rect(200, 0, 50, 30)
  fill('purple')
  rect(250, 0, 50, 30)
  fill('white')
  rect(300, 0, 50, 30)
  fill('black')
  rect(350, 0, 50, 30)
  fill('pink')
  rect(400, 0, 50, 30)
}
function changeColor() {
  if (mouseIsPressed) {
    if (mouseY < 30) {
      if (mouseX > 0 && mouseX < 50) {
        brushColor = 'blue';

      } else if (mouseX < 100) {
        brushColor = 'green';
        strokes = 2
      } else if (mouseX < 150) {
        brushColor = 'yellow';
        strokes = 2
      } else if (mouseX < 200) {
        brushColor = 'orange';
        strokes = 2
      } else if (mouseX < 250) {
        brushColor = 'red';
        strokes = 2
      } else if (mouseX < 300) {
        brushColor = 'purple';
        strokes = 2
      } else if (mouseX < 350) {
        brushColor = 'white';
        strokes = 2
      } else if (mouseX < 400) {
        brushColor = 'black';
        strokes = 2
      }
      else if (mouseX < 450) {
        brushColor = 240
        strokes = 100
      }
    }
  }
}
function draw() {
  //This loop gets run over and over again
  brushX = mouseX;
  brushY = mouseY;

  //call the drawColorPicker function
  drawColorPicker();
  changeColor();
  if (mouseIsPressed) {
    stroke(brushColor);
    strokeWeight(strokes);
    line(brushX, brushY, pmouseX, pmouseY);
  }
  if (keyCode === 32 & keyIsPressed) {
    // space bar to clear screen
    background(240)
  }
  // 	text(mouseX + ", " + mouseY, 350, 350);
  if (keyCode === 107 & keyIsPressed) {
    strokes += 1
  }
  if (keyCode === 109 & keyIsPressed) {
    strokes -= 1
  }
}


