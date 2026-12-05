import AutomatonWithPathfinding from "./class/AutomatonWithPathfinding.js";
import TerrainRenderer from "./class/TerrainRenderer.js";
import Tweens from "./class/Tweens.js";
import Circle from "./class/Circle.js";
import Vector2D from "./class/Vector2D.js";
import CellConverter from "./class/CellConverter.js";
import PathFollower from "./class/PathFollower.js";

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
let startCell; //si aucune case libre terrain regen
do {
  terrain.generate(generations);
  startCell = terrain.getRandomFreeCell();
} while (startCell === null);

const terrainRenderer = new TerrainRenderer({ automaton: terrain, ctx, cellSize });

const tweens = new Tweens();

// Circle
const converter = new CellConverter({ cellSize });
const circle = new Circle({
  position: converter.cellToPosition(startCell),
  radius: cellSize * 0.35,
  color: '#d94f30',
  velocity: new Vector2D(),
});

// Destination
const follower = new PathFollower({ circle, cell: startCell, terrain, converter, tweens });let destination = null;
let isDestinationReachable = true;

// canvas.addEventListener("pointerdown", (event) => {
//   const cell = converter.positionToCell({ x: event.offsetX, y: event.offsetY });
//   if (!terrain.isWalkable(cell)) return;
//
//   destination = cell;
//   terrain.flowFieldTo(cell.row, cell.col);
//
//   const isAlreadyThere = cell.row === circleCell.row && cell.col === circleCell.col;
//   isDestinationReachable = isAlreadyThere || terrain.getNextCell(circleCell) !== false;
// });

canvas.addEventListener("pointerdown", (event) => {
  if (follower.isMoving) return;

  const cell = converter.positionToCell({ x: event.offsetX, y: event.offsetY });
  if (!terrain.isWalkable(cell)) return;

  destination = cell;
  terrain.flowFieldTo(cell.row, cell.col);

  isDestinationReachable = follower.isAt(cell) || terrain.getNextCell(follower.cell) !== false;
  if (isDestinationReachable) {
    follower.followFlow();
  }
});

// Main loop
function tickUpdate(dt) {
  tweens.update(dt);
}

function tickRender() {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  terrainRenderer.draw();
  if (destination) {
    terrainRenderer.drawDestination(destination, isDestinationReachable);
  }
  ctx.save();
  circle.draw(ctx);
  ctx.restore();
}

// //TEST temp de cases
// const test = new AutomatonWithPathfinding({ rows: 3, cols: 3 });
// const layout = [
//  [1, 1, 0],
//  [0, 1, 1],
//  [1, 1, 1],
// ];
//
// for (let row = 0; row < 3; row++) {
//   for (let col = 0; col < 3; col++) {
//     test.getMatrix2D().set(row, col, layout[row][col]);
//   }
// }
//
// console.log(test.getWalkableNeighbors({ row: 1, col: 1 }));
// console.log(test.getWalkableNeighbors({ row: 0, col: 0 }));

//test de conversion
// console.log(converter.positionToCell(converter.cellToPosition({ row: 3, col: 5 })));

MainLoop.setSimulationTimestep(1000 / 60);
MainLoop
    .setUpdate(tickUpdate)
    .setDraw(tickRender)
    .start();

document.addEventListener("visibilitychange", () => {
  document.hidden ? MainLoop.stop() : MainLoop.start();
});

