# Grid Pursuit: Cheese

<img src="Screenshot.png" alt="Grid Pursuit Cheese gameplay screenshot" width="600">

Grid Pursuit: Cheese is a browser-based HTML5 Canvas game where Mikey tries to collect cheese while avoiding kitties on a 10x10 grid. The game combines planned movement, random enemy motion, traps, optional walls, and a simple score system.


[Click here to play demo](https://hanz14c.github.io/Grid-Pursuit-Cheese/)

## Gameplay

Mikey starts in the upper-left grid cell. The player queues exactly five actions, then runs them as a short movement sequence. After each Mikey action, every kitty moves randomly. The goal is to collect cheese, avoid colliding with kitties, and use traps strategically.

The game ends when Mikey meets a kitty, unless God Mode is enabled for testing.

## Controls

- Arrow keys: queue Mikey's movement commands.
- `M`: queue a trap placement at Mikey's current position.
- `Move Mikey`: execute the queued five-command sequence.
- `Reset`: restart the game.
- `Wall On/Off`: toggle random walls for testing and extra difficulty.
- `God Mode`: testing-only mode that prevents Mikey from being caught.

## Features

- Canvas-rendered 10x10 grid and custom-drawn characters.
- Random cheese, kitty, trap, and wall placement checks.
- Random enemy movement after each player action.
- Multiple kitties stored and updated through coordinate arrays.
- Optional wall mode with ten randomly placed wall blocks.
- Trap mechanic that can catch one kitty at a time.
- Collision checks for Mikey, kitties, cheese, walls, and traps.
- Alerts for major events such as trapped kitties or kitties eating cheese.
- Game over screen drawn directly on the canvas.