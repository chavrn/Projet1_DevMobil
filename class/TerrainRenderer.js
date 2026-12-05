export default class TerrainRenderer {

    constructor({automaton, ctx, cellSize, colorFree = '#ffc8ff', colorWall = '#ff0084'}) {
        this.automaton = automaton;
        this.ctx = ctx;
        this.cellSize = cellSize;
        this.colorFree = colorFree;
        this.colorWall = colorWall;
    }

    draw() {
        this.automaton.getMatrix2D().forEach((row, col) => {
            if (this.automaton.isAlive(row, col)) {
                this.fillCell(row, col, this.colorFree);
            } else {
                this.drawWall(row, col);
            }
        });
    }

    drawWall(row, col) {
        this.fillCell(row, col, this.colorWall);
    }

    drawDestination({ row, col }, isReachable) {
        this.fillCell(row, col, isReachable ? '#2e9e5b' : '#d62828');
    }

    fillCell(row, col, color) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(col * this.cellSize, row * this.cellSize, this.cellSize, this.cellSize);
    }

    getCellCenter(row, col) {
        return {
            x: col * this.cellSize + this.cellSize / 2,
            y: row * this.cellSize + this.cellSize / 2,
        };
    }

}