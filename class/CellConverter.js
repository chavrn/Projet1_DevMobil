import Vector2D from "./Vector2D.js";

export default class CellConverter {

    constructor({ cellSize }) {
        this.cellSize = cellSize;
    }

    cellToPosition({ row, col }) {
        return new Vector2D({
            x: col * this.cellSize + this.cellSize / 2,
            y: row * this.cellSize + this.cellSize / 2,
        });
    }

    positionToCell({ x, y }) {
        return {
            row: Math.floor(y / this.cellSize),
            col: Math.floor(x / this.cellSize),
        };
    }

}