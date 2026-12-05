import Circle from "./Circle.js";
import { drawImageCentered } from "../lib/drawing.js";

export default class Sprite extends Circle {

    constructor({ position, radius, velocity, image }) {
        super({ position, radius, velocity });
        this.image = image;
    }

    draw(ctx) {
        drawImageCentered(ctx, this.image, this.position, this.radius * 2);
    }

}