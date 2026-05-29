"use strict";

// Canvas drawing helpers.

function drawBackground() {
    // Background
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "khaki";
    ctx.rect(0,0,600,600);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#F5EED6";
    ctx.rect(50,50,500,500);
    ctx.fill();
    ctx.restore();

    // Gird lines
    ctx.save();
    ctx.translate(50,50);
    ctx.beginPath();
    ctx.strokeStyle = "#B9B5A5";
    for (let i=0; i<=10; i++) { // 10 * 10 girds
        ctx.moveTo(0,i*50);
        ctx.lineTo(500,i*50);
        ctx.moveTo(i*50,0);
        ctx.lineTo(i*50,500);
    }
    ctx.stroke();
    ctx.restore();
}

function drawWalls() {
    ctx.save();
    ctx.translate(50,50);
    ctx.beginPath();
    ctx.fillStyle = "#98968C";
    for (let i=0; i<10; i++) {
        ctx.rect(wallsArrays[i][0]+2,wallsArrays[i][1]+2,46,46);
    }
    ctx.fill();
    ctx.restore();
}

// Trap Canvas
function drawTrap(x,y) {
    ctx.save();
    ctx.translate(50,50);
    ctx.translate(x,y);

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#F59F37";
    ctx.lineWidth = 2;
    ctx.arc(25,25,21.5,0,2*Math.PI);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rotate(-45*Math.PI/180);
    ctx.scale(1,0.5);
    ctx.strokeStyle = "#F59F37";
    ctx.lineWidth = 2;
    ctx.arc(0,78.7106,10,0,2*Math.PI);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rotate(-45*Math.PI/180);
    ctx.fillStyle = "#F59F37";
    ctx.rect(-21.5,36.3553,11.5,3);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rotate(-45*Math.PI/180);
    ctx.fillStyle = "#F59F37";
    ctx.arc(0,27.3553,6,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rotate(-45*Math.PI/180);
    ctx.fillStyle = "#F59F37";
    ctx.moveTo(-5.5963,25.1917);
    ctx.lineTo(-10.9813,38.9947);
    ctx.lineTo(-2.5,34.0946);
    ctx.lineTo(2.5,34.0946);
    ctx.lineTo(10.9327,38.9947);
    ctx.lineTo(5.5963,25.1917);
    ctx.fill();
    ctx.restore();

    ctx.restore();
}

// Mikey Canvas
function drawMikey(x,y) {
    ctx.save();
    ctx.translate(50,50);
    ctx.translate(x,y);

    // Mikey Canvas here

    // Face left part
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "lightblue";
    ctx.moveTo(25,12.5);
    ctx.lineTo(14,12.5);
    ctx.lineTo(8.7,35.5);
    ctx.lineTo(25,43.5);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "lightblue";
    ctx.arc(19,35.5,10,53*Math.PI/180,176*Math.PI/180);
    ctx.arc(11,15.5,10,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "pink";
    ctx.arc(11,15.5,3,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Face right part
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "lightslategray";
    ctx.moveTo(25,12.5);
    ctx.lineTo(25,43.5);
    ctx.lineTo(30,43);
    ctx.lineTo(41.3,35.5);
    ctx.lineTo(36,12.5);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "lightslategray";
    ctx.arc(39,15.5,10,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "lightslategray";
    ctx.arc(31,35.5,10,0,127*Math.PI/180);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "palevioletred";
    ctx.arc(39,15.5,3,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Left beard
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4;
    ctx.moveTo(16,34.5);
    ctx.lineTo(6.5,34);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4;
    ctx.moveTo(17.5,39);
    ctx.lineTo(8,42.5);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(16,34.5,2,0,2*Math.PI);
    ctx.arc(6.5,34,2,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(17.5,39,2,0,2*Math.PI);
    ctx.arc(8,42.5,2,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Right beard
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4;
    ctx.moveTo(34,34.5);
    ctx.lineTo(43.5,34);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4;
    ctx.moveTo(32.5,39);
    ctx.lineTo(42,42.5);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(34,34.5,2,0,2*Math.PI);
    ctx.arc(43.5,34,2,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(32.5,39,2,0,2*Math.PI);
    ctx.arc(42,42.5,2,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Eyes
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4;
    ctx.moveTo(20.5,26.5);
    ctx.lineTo(20.5,28);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(20.5,26.5,2,0,2*Math.PI);
    ctx.arc(20.5,28,2,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4;
    ctx.moveTo(29.5,26.5);
    ctx.lineTo(29.5,28);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(29.5,26.5,2,0,2*Math.PI);
    ctx.arc(29.5,28,2,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Nose
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "tomato";
    ctx.lineWidth = 4;
    ctx.moveTo(24,38);
    ctx.lineTo(26,38);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "tomato";
    ctx.arc(24,38,2,0,2*Math.PI);
    ctx.arc(26,38,2,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Restore translate
    ctx.restore();
}

// Cheese Canvas
function drawCheese() {
    ctx.save();
    ctx.translate(50,50);
    ctx.translate(cheeseX,cheeseY);

    // Background
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#FFA1A1";
    ctx.arc(25,25,23.5,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#F9C0C0";
    ctx.arc(25,25,21.5,0,2*Math.PI);
    ctx.stroke();
    ctx.restore();


    // Cheese
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#FFF276";
    ctx.arc(23.5,30,22,-86*Math.PI/180,-35*Math.PI/180);
    ctx.moveTo(8.5,23);
    ctx.lineTo(25,8);
    ctx.lineTo(41.5,17.5);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#FFD033";
    ctx.moveTo(8.5,23);
    ctx.lineTo(8.5,39);
    ctx.lineTo(41.5,33.5);
    ctx.lineTo(41.5,17.5);
    ctx.fill();
    ctx.restore();

    // Holes
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#F0B800";
    ctx.arc(16,27.5,1.5,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#F0B800";
    ctx.arc(18,19.5,1,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#F0B800";
    ctx.arc(23.5,14.5,1.5,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#F0B800";
    ctx.arc(25.5,30,3,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#F0B800";
    ctx.arc(33.5,20,3,0,2*Math.PI);
    ctx.fill();
    ctx.restore();
    
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#F0B800";
    ctx.arc(34,29.5,2,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Corner
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#FFA1A1";
    ctx.arc(8.5,31,3.5,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.restore();
}

// Kitty Canvas
function drawKitty(x,y) {
    ctx.save();
    ctx.translate(50,50);
    ctx.translate(x,y);
    ctx.beginPath();

    // Left ear
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#FFC677";
    ctx.arc(60,20,55,164*Math.PI/180,196*Math.PI/180);
    ctx.arc(-9.5,56,54,-54*Math.PI/180,-72*Math.PI/180,true);
    ctx.moveTo(7.18,4.64);
    ctx.lineTo(7.17,35.35);
    ctx.lineTo(22,12);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#F1948A";
    ctx.arc(60,20,51,169*Math.PI/180,191*Math.PI/180);
    ctx.arc(-9.5,56,50,-51*Math.PI/180,-67*Math.PI/180,true);
    ctx.moveTo(9.99,9.95);
    ctx.lineTo(9.99,30.04);
    ctx.lineTo(27.5,20);
    ctx.fill();
    ctx.restore();

    // Right ear
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#ADADAD";
    ctx.arc(-10,20,55,-16*Math.PI/180,16*Math.PI/180);
    ctx.arc(59.5,56,54,-108*Math.PI/180,-126*Math.PI/180,true);
    ctx.moveTo(42.82,4.64);
    ctx.lineTo(42.82,35.35);
    ctx.lineTo(27.9,12.21);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "pink";
    ctx.arc(-10,20,51,-11*Math.PI/180,11*Math.PI/180);
    ctx.arc(59.5,56,50,-113*Math.PI/180,-127*Math.PI/180,true);
    ctx.moveTo(40,9.95);
    ctx.lineTo(40,30);
    ctx.lineTo(22.5,20);
    ctx.fill();
    ctx.restore();

    // Face
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "white";
    ctx.arc(25,32,20,1*Math.PI,2*Math.PI);
    ctx.arc(20,32,15,0.5*Math.PI,1*Math.PI);
    ctx.arc(30,32,15,0,0.5*Math.PI);
    ctx.rect(20,32,10,15);
    ctx.fill();
    ctx.restore();
    
    // Left pattern
    ctx.save();
    ctx.beginPath();
    ctx.arc(25,32,20,1*Math.PI,2*Math.PI);
    ctx.arc(20,32,15,0.5*Math.PI,1*Math.PI);
    ctx.arc(30,32,15,0,0.5*Math.PI);
    ctx.rect(20,32,10,15);
    ctx.clip(); // Clip an area for pattern on face
    ctx.beginPath();
    ctx.fillStyle = "#FFC677";
    ctx.arc(-3,11,26,0,2*Math.PI); // Change this value later
    ctx.fill();
    ctx.restore();

    // Right pattern
    ctx.save();
    ctx.beginPath();
    ctx.arc(25,32,20,1*Math.PI,2*Math.PI);
    ctx.arc(20,32,15,0.5*Math.PI,1*Math.PI);
    ctx.arc(30,32,15,0,0.5*Math.PI);
    ctx.rect(20,32,10,15);
    ctx.clip(); // Clip an area for pattern on face
    ctx.beginPath();
    ctx.fillStyle = "#ADADAD";
    ctx.arc(53,11,26,0,2*Math.PI); // Change this value later
    ctx.fill();
    ctx.restore();

    // Eyes
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#353535";
    ctx.arc(14,27,2.5,0,2*Math.PI);
    ctx.arc(14,29.5,2.5,0,2*Math.PI);
    ctx.rect(11.5,27,5,2.5);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#353535";
    ctx.arc(36,27,2.5,0,2*Math.PI);
    ctx.arc(36,29.5,2.5,0,2*Math.PI);
    ctx.rect(24,27.5,2,2.5);
    ctx.fill();
    ctx.restore();    

    // Nose
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#353535";
    ctx.arc(24,29.5,2,0,2*Math.PI);
    ctx.arc(26,29.5,2,0,2*Math.PI);
    ctx.rect(33.5,27,5,2.5);
    ctx.fill();
    ctx.restore(); 
    
    // Mouth
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#353535";
    ctx.lineWidth = 2;
    ctx.moveTo(25,31.5);
    ctx.lineTo(25,35);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#353535";
    ctx.lineWidth = 2;
    ctx.arc(22.5,35,2.5,0,Math.PI);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#353535";
    ctx.lineWidth = 2;
    ctx.arc(27.5,35,2.5,0,Math.PI);
    ctx.stroke();
    ctx.restore();

    // Beard
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#353535";
    ctx.lineWidth = 2;
    ctx.moveTo(12.5,34.5);
    ctx.lineTo(2.5,32);
    ctx.moveTo(12.5,39.5);
    ctx.lineTo(5,42);
    ctx.moveTo(37.5,34.5);
    ctx.lineTo(47.5,32);
    ctx.moveTo(37.5,39.5);
    ctx.lineTo(45,42);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
    
}

// "GAME OVER" messange
function drawGameOver() {
    // Checkerboard background
    for (let i=0; i<15; i++) {
        ctx.save();
        ctx.beginPath();
        ctx.fillStyle = "white";
        ctx.translate(i*40,0);
        for (let j=0; j<15; j++) {
            ctx.rect(0,0,20,20);
            ctx.translate(0,40);
        }
        ctx.fill();
        ctx.restore();
    }

    for (let i=0; i<15; i++) {
        ctx.save();
        ctx.beginPath();
        ctx.fillStyle = "white";
        ctx.translate(20,20);
        ctx.translate(i*40,0);
        for (let j=0; j<15; j++) {
            ctx.rect(0,0,20,20);
            ctx.translate(0,40);
        }
        ctx.fill();
        ctx.restore();
    }

    // Game Over meange
    // Font shadow
    ctx.save();
    ctx.font = "90px Arial";
    ctx.fillStyle = "#DC4040";
    ctx.fillText("GAME OVER",33,423);
    ctx.restore();

    ctx.save();
    ctx.font = "90px Arial";
    ctx.fillStyle = "#FF6767";
    ctx.fillText("GAME OVER",30,420);
    ctx.restore();

    // Mikey dead
    ctx.save();
    ctx.translate(200,140);

    // Tongue
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "tomato";
    ctx.arc(25*4,47*4,3*4,0,2*Math.PI);
    ctx.rect(22*4,43*4,6*4,4*4);
    ctx.fill();
    ctx.restore();

    // Face left part
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "lightblue";
    ctx.moveTo(25*4,12.5*4);
    ctx.lineTo(14*4,12.5*4);
    ctx.lineTo(8.7*4,35.5*4);
    ctx.lineTo(25*4,43.5*4);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "lightblue";
    ctx.arc(19*4,35.5*4,10*4,53*Math.PI/180,176*Math.PI/180);
    ctx.arc(11*4,15.5*4,10*4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "pink";
    ctx.arc(11*4,15.5*4,3*4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Face right part
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "lightslategray";
    ctx.moveTo(25*4,12.5*4);
    ctx.lineTo(25*4,43.5*4);
    ctx.lineTo(30*4,43*4);
    ctx.lineTo(41.3*4,35.5*4);
    ctx.lineTo(36*4,12.5*4);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "lightslategray";
    ctx.arc(39*4,15.5*4,10*4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "lightslategray";
    ctx.arc(31*4,35.5*4,10*4,0,127*Math.PI/180);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "palevioletred";
    ctx.arc(39*4,15.5*4,3*4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Left beard
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4*4;
    ctx.moveTo(16*4,34.5*4);
    ctx.lineTo(6.5*4,34*4);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4*4;
    ctx.moveTo(17.5*4,39*4);
    ctx.lineTo(8*4,42.5*4);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(16*4,34.5*4,2*4,0,2*Math.PI);
    ctx.arc(6.5*4,34*4,2*4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(17.5*4,39*4,2*4,0,2*Math.PI);
    ctx.arc(8*4,42.5*4,2*4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Right beard
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4*4;
    ctx.moveTo(34*4,34.5*4);
    ctx.lineTo(43.5*4,34*4);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4*4;
    ctx.moveTo(32.5*4,39*4);
    ctx.lineTo(42*4,42.5*4);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(34*4,34.5*4,2*4,0,2*Math.PI);
    ctx.arc(43.5*4,34*4,2*4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(32.5*4,39*4,2*4,0,2*Math.PI);
    ctx.arc(42*4,42.5*4,2*4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Eyes
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4*4;
    ctx.moveTo(15*4,22.5*4);
    ctx.lineTo(35*4,30*4);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(15*4,22.5*4,2*4,0,2*Math.PI);
    ctx.arc(35*4,30*4,2*4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "#373f52";
    ctx.lineWidth = 4*4;
    ctx.moveTo(15*4,30*4);
    ctx.lineTo(35*4,22.5*4);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "#373f52";
    ctx.arc(15*4,30*4,2*4,0,2*Math.PI);
    ctx.arc(35*4,22.5*4,2*4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    // Nose
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = "tomato";
    ctx.lineWidth = 4*4;
    ctx.moveTo(24*4,38*4);
    ctx.lineTo(26*4,38*4);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = "tomato";
    ctx.arc(24*4,38*4,2*4,0,2*Math.PI);
    ctx.arc(26*4,38*4,2*4,0,2*Math.PI);
    ctx.fill();
    ctx.restore();

    ctx.restore();
}
