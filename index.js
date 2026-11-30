import Automaton from "./class/Automaton.js";
import TerrainRenderer from "./class/TerrainRenderer.js";
import Tweens from "./class/Tweens.js";

/* Init canvas */
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;

/* Terrain generation (cave-like rule B678/S345678) */
const cellSize = 20;
const generations = 8;
const rows = Math.floor(ctx.canvas.height / cellSize);
const cols = Math.floor(ctx.canvas.width / cellSize);

const terrain = new Automaton({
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

/* Init tween manager */
const tweens = new Tweens();

/* Main loop */
function tickUpdate(dt) {
  tweens.update(dt);
}

function tickRender() {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  terrainRenderer.draw();
}

MainLoop.setSimulationTimestep(1000 / 60);
MainLoop
    .setUpdate(tickUpdate)
    .setDraw(tickRender)
    .start();

document.addEventListener("visibilitychange", () => {
  document.hidden ? MainLoop.stop() : MainLoop.start();
});