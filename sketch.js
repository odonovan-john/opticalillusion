let redset = [200,175];
let greenset = [226,201];
let blueset = [98,73];

let darkredset = [150,125];
let darkgreenset = [176,151];
let darkblueset = [48,23];

let trigger = 1;

function setup() {
  createCanvas(600, 600);
  rectMode(CENTER);
  angleMode(DEGREES);
  noStroke();
}

function draw() {
  background(220);

  if(trigger == 0){
for (let i = 0; i <= 12; i++) {
    let shift = floor(frameCount / 20);
    let colorIndex = (i + shift) % redset.length;

    fill(darkredset[colorIndex], darkgreenset[colorIndex],darkblueset[colorIndex]);

    //verticals
    let Y1 = 600 - (i * 100);
    let X1 = 600 - (i * 100);
    quad(X1+50, Y1+50, X1+100, Y1+0, X1+100, Y1+100, X1+50, Y1+150);

    //horizontals
    let Y2 =  (i * 100);
    let X2 = 50 + (i * 100);
  fill(redset[colorIndex], greenset[colorIndex],blueset[colorIndex]);
    quad(X2-50, Y2, X2+50, Y2, X2, Y2+50, X2-100, Y2+50);
  }
  fill("#ffee8c");
  quad(0,50,50,50,50,600,0,600);
  quad(50,150,150,150,150,600,0,600);
  quad(150,250,250,250,250,600,150,600);
  quad(250,350,350,350,350,600,250,600);
  quad(350,450,450,450,450,600,350,600);
  quad(450,550,550,550,550,600,450,600);
  fill("#90d5ff");
  quad(100,0,600,0,600,100,100,100);
  quad(200,100,600,100,600,200,200,200);
  quad(300,200,600,200,600,300,300,300);
  quad(400,300,600,300,600,400,400,400);
  quad(500,400,600,400,600,500,500,500);
    }
    else if (trigger == 1){
      rotateCanvas180();
for (let i = 0; i <= 12; i++) {
    let shift = floor(frameCount / 20);
    let colorIndex = (i + shift) % redset.length;

    fill(darkredset[colorIndex], darkgreenset[colorIndex],darkblueset[colorIndex]);

  //verticals
    let Y1 = 600 - (i * 100);
    let X1 = 600 - (i * 100);
    quad(X1+50, Y1+50, X1+100, Y1+0, X1+100, Y1+100, X1+50, Y1+150);
  //horizontals
    let Y2 =  (i * 100);
    let X2 = 50 + (i * 100);
      fill(redset[colorIndex],greenset[colorIndex],blueset[colorIndex]);
    quad(X2-50, Y2, X2+50, Y2, X2, Y2+50, X2-100, Y2+50);
  }
  fill("#ffee8c");
  quad(0,50,50,50,50,600,0,600);
  quad(50,150,150,150,150,600,0,600);
  quad(150,250,250,250,250,600,150,600);
  quad(250,350,350,350,350,600,250,600);
  quad(350,450,450,450,450,600,350,600);
  quad(450,550,550,550,550,600,450,600);
  fill("#90d5ff");
  quad(100,0,600,0,600,100,100,100);
  quad(200,100,600,100,600,200,200,200);
  quad(300,200,600,200,600,300,300,300);
  quad(400,300,600,300,600,400,400,400);
  quad(500,400,600,400,600,500,500,500);
    }
      
}

function keyPressed() {
  if(key === "f"){
    if(trigger == 0){
      trigger = 1;
    } else{
      trigger = 0;
    }
  }
  }

function rotateCanvas180() {
  translate(width / 2, height / 2);
  rotate(180);                  
  translate(-width / 2, -height / 2);
}