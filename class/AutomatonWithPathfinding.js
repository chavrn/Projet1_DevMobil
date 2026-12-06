import Automaton from "./Automaton.js";

export default class AutomatonWithPathfinding extends Automaton { //Fille de Automaton

    generate(generations) { //remplissage aléatoire de la matrice
        this.addRandomLive();
        for (let i = 0; i < generations; i++) {
            this.applyRule();
        }
    }

    getRandomFreeCell() { //liste des cases libres => 1 case aleatoire
        const freeCells = [];
        this.matrix.forEach((row, col) => {
            if (this.isAlive(row, col)) freeCells.push({ row, col });
        });
        if (freeCells.length === 0) return null;
        return freeCells[Math.floor(Math.random() * freeCells.length)];
    }

    getWalkableNeighbors({ row, col }) { // voisins vivants et accessibles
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

    initFlowMap() { //initialisation de la flowmap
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

    //is walkable = isAlive + isValidIndex
    isWalkable({ row, col }) {
        return this.matrix.isValidIndex(row, col) && this.isAlive(row, col);
    }

    //next cell dispo dans le flowmap
    getNextCell({ row, col }) {
        return this.flowMap[row][col];
    }


}