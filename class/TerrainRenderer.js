export default class TerrainRenderer {

  constructor({automaton, ctx, cellSize, colorFree = '#e8dcc4', colorWall = '#3b2f2f'}) {
    this.automaton = automaton;
    this.ctx = ctx;
    this.cellSize = cellSize;
    this.colorFree = colorFree;
    this.colorWall = colorWall;
  }

  draw() {
    this.automaton.getMatrix2D().forEach((row, col) => {
      const isFree = this.automaton.isAlive(row, col);
      this.ctx.fillStyle = isFree ? this.colorFree : this.colorWall;
      this.ctx.fillRect(col * this.cellSize, row * this.cellSize, this.cellSize, this.cellSize);
    });
  }

}