import AutomatonWithPathfinding from "./class/AutomatonWithPathfinding.js";
import TerrainRenderer from "./class/TerrainRenderer.js";
import Tweens from "./class/Tweens.js";

// Init canvas
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;

// Terrain generation (cave-like rule B678/S345678)
const cellSize = 20;
const generations = 8;
const rows = Math.floor(ctx.canvas.height / cellSize);
const cols = Math.floor(ctx.canvas.width / cellSize);

const terrain = new AutomatonWithPathfinding({
  rows,
  cols,
  aliveProbability: 0.55,
  birth: [6, 7, 8],
  survival: [3, 4, 5, 6, 7, 8],
});
for (let i = 0; i < generations; i++) {
  terrain.applyRule();
}

const terrainRenderer = new TerrainRenderer({ automaton: terrain, ctx, cellSize });

const tweens = new Tweens();

// Main loop
function tickUpdate(dt) {
  tweens.update(dt);
}

function tickRender() {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  terrainRenderer.draw();
}

// TEST temp de cases
//const test = new AutomatonWithPathfinding({ rows: 3, cols: 3 });
//const layout = [
//  [1, 1, 0],
//  [0, 1, 1],
//  [1, 1, 1],
//];

for (let row = 0; row < 3; row++) {
  for (let col = 0; col < 3; col++) {
    test.getMatrix2D().set(row, col, layout[row][col]);
  }
}

console.log(test.getWalkableNeighbors({ row: 1, col: 1 }));
console.log(test.getWalkableNeighbors({ row: 0, col: 0 }));

MainLoop.setSimulationTimestep(1000 / 60);
MainLoop
    .setUpdate(tickUpdate)
    .setDraw(tickRender)
    .start();

document.addEventListener("visibilitychange", () => {
  document.hidden ? MainLoop.stop() : MainLoop.start();
});

