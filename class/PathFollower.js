export default class PathFollower {

    constructor({ circle, cell, terrain, converter, tweens, speed = 0.15 }) {
        this.circle = circle;
        this.cell = cell;
        this.terrain = terrain;
        this.converter = converter;
        this.tweens = tweens;
        this.speed = speed; // pixels per millisecond
        this.isMoving = false;
    }

    isAt({ row, col }) {
        return this.cell.row === row && this.cell.col === col;
    }

    setCircle(circle) {
        this.circle = circle;
    }

    followFlow() {
        const nextCell = this.terrain.getNextCell(this.cell);
        if (nextCell === false) {
            this.isMoving = false;
            return;
        }
        this.isMoving = true;
        this.moveToCell(nextCell);
    }

    moveToCell(nextCell) {
        const start = this.circle.position.clone(); //clone pour pas modif le start point
        const end = this.converter.cellToPosition(nextCell);
        const distance = Math.hypot(end.x - start.x, end.y - start.y);

        this.tweens.create({
            from: 0,
            to: 1,
            dur: distance / this.speed,
            ease: 'linear',
            animate: progress => {
                this.circle.position = start.clone().lerp(end, progress);
            },
            onComplete: () => {
                this.cell = nextCell;
                this.followFlow();
            },
        });
    }

}