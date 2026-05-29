"use strict";

let mikeyX;
let mikeyY;
let moveMikeyArray = []; // Pressed keys
let kittyX;
let kittyY;
let kittiesArrays = [[kittyX,kittyY]];
let cheeseX;
let cheeseY;
let wall = false; // Walls state, for testing only
let wallsArrays = [];
let trapX;
let trapY;
let trapSwitch = false;
let score;
let gameOvered = false; // Game state
let timer; // Interval ID
let ctx; // Canvas
let godMode = false; // God Mode state, For testing only

function updateScoreboard() {
    document.getElementById("eatenCalculator").innerHTML = score*100;
}

function updateMoveQueue() {
    document.getElementById("keyPressed").innerHTML = moveMikeyArray.length ? moveMikeyArray.join(" ") : "None";
}

// Page onload
function setup() {
    ctx = document.getElementById("drawSurface").getContext("2d");
    
    // Wall state
    if (wall == true) {
        document.getElementById("wallState").innerHTML = "On";
    } else {
        document.getElementById("wallState").innerHTML = "Off";
    }

    if (godMode == true) {
        document.getElementById("godModeState").innerHTML = "On";
    } else {
        document.getElementById("godModeState").innerHTML = "Off";
    }

    resetButton(); // call reset onload
    updateMoveQueue();
}

// Reset button
function resetButton() {
    gameOvered = false;
    // Reset Mikey
    mikeyX = 0;
    mikeyY = 0;
    moveMikeyArray = [];
    trapSwitch = false;
    trapX = -1;
    trapY = -1;

    // Reset Walls
    randomWalls();

    // Reset Cheese, Kitty
    randomKitty();
    kittiesArrays = [[kittyX,kittyY]];
    randomCheese();

    updateSurface();
    // Reset eaten times
    score = 0;
    updateScoreboard();
    updateMoveQueue();
    clearInterval(timer);
}

// Button to move Mikey
function moveMikeyInterval() {
    clearInterval(timer); // clearInterval at first to avoid bug: Sometime the Interval doesn't stop when push button before finish last movement.
    if (moveMikeyArray.length == 5) { // Only full 5 commands can be executed.
        timer = setInterval(moveMikey,250);
    }
}

// Update surface
function updateSurface() {
    ctx.clearRect(0,0,600,600);

    // Draw Gird
    drawBackground();

    if (wall == true) {
        drawWalls();
    }

    // Check Kitty get trapped at last, incase Mikey and Trap in same location, each trap only catch ONE Kitty
    for (let i=0; i<kittiesArrays.length; i++) {
        if (getTrapped(i)) {
            trapSwitch = false;
            trapX = -1;
            trapY = -1;
            score += 2.5;
            kittiesArrays.splice(i,1);
            alert("A Kitty get trapped, score + 250 !");
            updateScoreboard();
            newKittyJoinIn();
            i--;
        } else {
            drawKitty(kittiesArrays[i][0],kittiesArrays[i][1]);
        }
    }

    if (trapSwitch == true) {
        drawTrap(trapX,trapY);
    }

    // Draw Mikey, Cheese, Kitty
    drawCheese();
    drawMikey(mikeyX,mikeyY);


    // Draw walls
    if (wall == true) {
        drawWalls();
    }
}

// Keyboard event, move Mikey
function moveMikey() {
    let k;

    // Check gameover
    if (gameOvered == false) {
        k = moveMikeyArray[0];
    }

    // Check in gird, update Mikey loaction
    if (k == "&uarr;" && mikeyY>= 50) {
        mikeyY -= 50;
    } else if (k == "&darr;" && mikeyY<=400) {
        mikeyY += 50;
    } else if (k == "&larr;" && mikeyX>=50) {
        mikeyX -= 50;
    } else if (k == "&rarr;" && mikeyX<=400) {
        mikeyX += 50;
    } else if (k == "Trap") {
        trapSwitch = true;
        trapX = mikeyX;
        trapY = mikeyY;
    }

    // Check if bashed Walls, send back Mikey location
    if (wall == true) {
        if (k == "&uarr;" && checkInWalls(mikeyX,mikeyY)) {
            mikeyY += 50;
        } else if (k == "&darr;" && checkInWalls(mikeyX,mikeyY)) {
            mikeyY -= 50;
        } else if (k == "&larr;" && checkInWalls(mikeyX,mikeyY)) {
            mikeyX += 50;
        } else if (k == "&rarr;" && checkInWalls(mikeyX,mikeyY)) {
            mikeyX -= 50;
        }
    }

    if (!meetKitty(mikeyX,mikeyY)) { // Check meet Kitty for first time: incase Mikey and Kitty swap location
        updateSurface();
        moveKittyRandomly();

        // Check Kitty get the Cheese
        for (let i=0; i<kittiesArrays.length; i++) {
            if (meetCheese(kittiesArrays[i][0],kittiesArrays[i][1])) {
                score -= 0.5;
                alert("Oops! Kitty get Cheese, score - 50 !")
                updateScoreboard();
                randomCheese();
            }
        }
    
        // Check eaten Cheese
        if (meetCheese(mikeyX,mikeyY)) {
            score++;
            updateScoreboard();
            newKittyJoinIn();
            randomCheese();
        }

        if (!meetKitty(mikeyX,mikeyY)) { // Check meet Kitty again: after checked Mikey's movement, now is Kitty's time
            updateSurface();
        } else if (godMode == false) {
            drawGameOver();
            clearInterval(timer);
            gameOvered = true;
        }
    
        moveMikeyArray.splice(0,1);
        if (gameOvered == false) {
            updateMoveQueue();
        }
    
        // Stop when all keys used
        if (moveMikeyArray.length == 0) {
            clearInterval(timer);
        }
    
    } else if (godMode == false) { // if Mikey "catch" a Kitty, game over
        drawGameOver();
        clearInterval(timer);
        gameOvered = true;
    }

}

// Type the movement of Mikey
function mikeyMovementKeys(e) {
    let k;
    // Check gameover
    if (gameOvered == false) {
        k = e.key;
    }

    if (moveMikeyArray.length<5) {
        // Check typed in keys, add arrow symbol and Trap into the arrays
        if (k == "ArrowUp") {
            moveMikeyArray.push("&uarr;");
            updateMoveQueue();
        } else if (k == "ArrowDown") {
            moveMikeyArray.push("&darr;");
            updateMoveQueue();
        } else if (k == "ArrowLeft") {
            moveMikeyArray.push("&larr;");
            updateMoveQueue();
        } else if (k == "ArrowRight") {
            moveMikeyArray.push("&rarr;");
            updateMoveQueue();
        } else if (k == "m" || k == "M") {
            moveMikeyArray.push("Trap");
            updateMoveQueue();
        }
    }
}

function moveKittyRandomly() {
    for (let i=0; i<kittiesArrays.length; i++) {
        // Random direction and check location with Walls & other Kitties
        let moveDirection = Math.round(Math.random()*8);

        if (moveDirection <= 2 && kittiesArrays[i][1] >= 50) { // Move up
            kittiesArrays[i][1] -= 50;
            if (checkInWalls(kittiesArrays[i][0],kittiesArrays[i][1]) || meetOtherKitty(i)) {
                kittiesArrays[i][1] += 50;
            }
        } else if (moveDirection <= 4 && kittiesArrays[i][1]<=400) { // Move down
            kittiesArrays[i][1] += 50;
            if (checkInWalls(kittiesArrays[i][0],kittiesArrays[i][1]) || meetOtherKitty(i)) {
                kittiesArrays[i][1] -= 50;
            }
        } else if (moveDirection <= 6 && kittiesArrays[i][0]>=50) { // Move left
            kittiesArrays[i][0] -= 50;
            if (checkInWalls(kittiesArrays[i][0],kittiesArrays[i][1]) || meetOtherKitty(i)) {
                kittiesArrays[i][0] += 50;
            }
        } else if (moveDirection <= 8 && kittiesArrays[i][0]<=400) { // Move right
            kittiesArrays[i][0] += 50;
            if (checkInWalls(kittiesArrays[i][0],kittiesArrays[i][1]) || meetOtherKitty(i)) {
                kittiesArrays[i][0] -= 50;
            }
        }    
    }
}

// Random Kitty location
function randomKitty() {
    kittyX = Math.round(Math.random()*9)*50;
    kittyY = Math.round(Math.random()*9)*50;

    // Check if Kitty in Walls
    // PLEASE NOTE: There is a small probability that Kitty will be randomed in location same with the value in wall arrays that has been checked.
    // For example, when found i=5, Kitty in a wall, then Kitty randomed to the value i=4, the loop will not check i=4. That's why I use a recursion.
    if (checkInWalls(kittyX,kittyY)) {
        randomKitty();
    }

    // Check if Kitty is same location with Mikey or Cheese or Trap
    while ((kittyX == 0 && kittyY == 0) || (kittyX == cheeseX && kittyY == cheeseY) || (kittyX == trapX && kittyY == trapY)) {
        kittyX = Math.round(Math.random()*9)*50;
        kittyY = Math.round(Math.random()*9)*50;
    }
}

// Random Cheese Location
function randomCheese() {
    cheeseX = Math.round(Math.random()*9)*50;
    cheeseY = Math.round(Math.random()*9)*50;

    // Check if Cheese is same location with kitty or Mikey or Trap
    while ((cheeseX == kittyX && cheeseY == kittyY) || (cheeseX == mikeyX && cheeseY == mikeyY) || (cheeseX == trapX && cheeseY == trapY)) {
        cheeseX = Math.round(Math.random()*9)*50;
        cheeseY = Math.round(Math.random()*9)*50;
    }

    // Check if Cheese in Walls or Kitty
    // PLEASE NOTE: There is a small probability that Cheese will be randomed in location same with the value in wall arrays that has been checked.
    // For example, when found i=5, Cheese in a wall, then cheese randomed to the value i=4, the loop will not check i=4. That's why I use a recursion.
    if (checkInWalls(cheeseX,cheeseY) || checkInKittyArrays(cheeseX,cheeseY)) {
        randomCheese();
    }
}

// Random new kitties
function newKittyJoinIn () {
    let x = Math.round(Math.random()*9)*50;
    let y = Math.round(Math.random()*9)*50;

    // Check random in Walls or Cheese or other Kitties location
    if (checkInWalls(x,y) || (x == cheeseX && y == cheeseY) || meetKitty(x,y)) {
        newKittyJoinIn();
    } else {
        kittiesArrays.push([x,y]);
    }
}

// Check something randomed in Walls
function checkInWalls(x,y) {
    for (let i=0; i<wallsArrays.length; i++) {
        if (x == wallsArrays[i][0] && y == wallsArrays[i][1]) {
            return true;
        }
    }
}

function checkInKittyArrays(x,y) {
    for (let i=0; i<kittiesArrays.length; i++) {
        if (x == kittiesArrays[i][0] && y == kittiesArrays[i][1]) {
            return true;
        }
    }
}

// Mikey or Kitty meetCheese
function meetCheese(x,y) {
    if (x == cheeseX && y == cheeseY) {
        return true;
    } else {
        return false;
    }
}

// Check meet Kitty
function meetKitty(x,y) {
    for (let i=0; i<kittiesArrays.length; i++) {
        if (x == kittiesArrays[i][0] && y == kittiesArrays[i][1]) {
            return true;
        }   
    }
}

// Chech Kitty meet other Kitties
function meetOtherKitty(n) {
    for (let i=0; i<kittiesArrays.length; i++) {
        if (i!= n) {
            if (kittiesArrays[n][0] == kittiesArrays[i][0] && kittiesArrays[n][1] == kittiesArrays[i][1]) {
                return true;
            }   
        }
    }
}

function getTrapped(i) {
    if (kittiesArrays[i][0] == trapX && kittiesArrays[i][1] == trapY) {
        return true;
    } else {
        return false;
    }
}

// Random vertical walls * 10 with 1 blocks
function randomWalls() {
    wallsArrays = [];
    for (let i=0; i<10; i++) {
        let x = Math.round(Math.random()*9)*50;
        let y = Math.round(Math.random()*9)*50;
        while (x == 0 && y == 0) { // Check random in Mikey start location
            x = Math.round(Math.random()*9)*50;
            y = Math.round(Math.random()*9)*50;
        }
        wallsArrays.push([x, y]);
    }
}

// Swtich walls On or Off, and reset the game
function wallSwitch() {
    if (wall == false) {
        wall = true;
        document.getElementById("wallState").innerHTML = "On";
    } else if ( wall == true) {
        wall = false;
        document.getElementById("wallState").innerHTML = "Off";
    }

    // Check game state and Mikey location to switch the wall
    if (gameOvered == true) {
        resetButton();
    } else if (checkInWalls(mikeyX,mikeyY)) {
        resetButton();
    } else {
        updateSurface();
    }
}

// Swtich God Mode On or Off, Testing only
function godModeSwitch() {
    if (godMode == false) {
        godMode = true;
        document.getElementById("godModeState").innerHTML = "On";
    } else if ( godMode == true) {
        godMode = false;
        document.getElementById("godModeState").innerHTML = "Off";
    }
}

