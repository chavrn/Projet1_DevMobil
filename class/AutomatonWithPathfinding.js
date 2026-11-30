import Automaton from "./Automaton.js";

export default class AutomatonWithPathfinding extends Automaton { //Fille de Automaton

    getWalkableNeighbors({ row, col }) {
        const neighbors = [];
        for (const [nextRow, nextCol] of this.matrix.getNeighborhoodIndexes(row, col)) {
            if (!this.isAlive(nextRow, nextCol)) continue;

            const isDiagonal = nextRow !== row && nextCol !== col;
            const sidesAreFree = this.isAlive(nextRow, col) && this.isAlive(row, nextCol);
            if (isDiagonal && !sidesAreFree) continue;

            neighbors.push({ row: nextRow, col: nextCol });
        }
        return neighbors;
    }

    initFlowMap() {
        this.flowMap = [];
        for (let row = 0; row < this.rows; row++) {
            this.flowMap[row] = [];
            for (let col = 0; col < this.cols; col++) {
                this.flowMap[row][col] = false;
            }
        }
    }

    flowFieldTo(row, col) {
        this.initFlowMap(); //Que des false§
        const frontier = []; //liste d'attente
        frontier.push({ row, col });
        this.flowMap[row][col] = { row, col };

        while (frontier.length > 0) {
            const cell = frontier.shift();

            this.getWalkableNeighbors(cell).forEach(next => {
                if (this.flowMap[next.row][next.col] === false) {
                    frontier.push(next);
                    this.flowMap[next.row][next.col] = cell;
                }
            });
        }
        this.flowMap[row][col] = false;
    }

}