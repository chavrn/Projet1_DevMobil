import TerrainRenderer from "./TerrainRenderer.js";
import { drawImageCentered } from "../lib/drawing.js";

export default class ImageTerrainRenderer extends TerrainRenderer {

    constructor({ automaton, ctx, cellSize, colorFree, colorWall, destinationImage, wallImage = null }) {
        super({ automaton, ctx, cellSize, colorFree, colorWall });
        this.destinationImage = destinationImage;
        this.wallImage = wallImage;
    }

    drawWall(row, col) {
        super.drawWall(row, col);
        if (this.wallImage) {
            drawImageCentered(this.ctx, this.wallImage, this.getCellCenter(row, col), this.cellSize);
        }
    }

    drawDestination({ row, col }, isReachable) {
        drawImageCentered(this.ctx, this.destinationImage, this.getCellCenter(row, col), this.cellSize * 1.4);
        if (!isReachable) {
            this.fillCell(row, col, 'rgba(214, 40, 40, 0.5)');
        }
    }

}