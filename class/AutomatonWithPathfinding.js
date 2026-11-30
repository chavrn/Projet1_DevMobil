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

}