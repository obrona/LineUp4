export enum Player {
    Empty = 0,
    P0 = 1, 
    P1 = 2,
}

export class LineUp4 {
    readonly R: number = 6;
    readonly C: number = 7;
    board: Player[][];
    currPlayer: Player;
    lastCellPlaced: number[] | null;
    winner: Player | null;
    winningLine: number[][];
    
    constructor() {
        this.board = Array.from({ length: this.R }, () => Array.from({ length: this.C }, () => Player.Empty));
        this.currPlayer = Player.P0;
        this.lastCellPlaced = null;
        this.winner = null;
        this.winningLine = [];
    }

    validPos(r: number, c: number): boolean {
        return r >= 0 && r < this.R && c >= 0 && c < this.C;
    }

    checkWin(r: number, c: number): [boolean, number[] | null] {
        // the 4 dirs are (up, down), (left, right) and the 2 diagonals.
        const dirs = [[-1,0,1,0],[0,-1,0,1],[-1,-1,1,1], [-1,1,1,-1]];
        for (const dir of dirs) {
            const [dx, dy, ex, ey] = dir;

            let cnt = 0;
            for (let x = r, y = c; this.validPos(x, y) && this.board[x][y] === this.currPlayer; x += dx, y += dy) {
                if (this.board[x][y] === this.currPlayer) cnt++;
            }
            for (let x = r + ex, y = c + ey; this.validPos(x, y) && this.board[x][y] === this.currPlayer; x += ex, y += ey) {
                if (this.board[x][y] === this.currPlayer) cnt++;
            }
            
            if (cnt >= 4) return [true, dir];
        }
        return [false, null];
    }

    getWinningLine(r: number, c: number, dir: number[]): number[][] {
        const [dx, dy, ex, ey] = dir;
        const winningLine = []
        for (let x = r, y = c; this.validPos(x, y) && this.board[x][y] === this.currPlayer; x += dx, y += dy) {
            if (this.board[x][y] === this.currPlayer) winningLine.push([x, y]);
        }
        for (let x = r + ex, y = c + ey; this.validPos(x, y) && this.board[x][y] === this.currPlayer ; x += ex, y += ey) {
            if (this.board[x][y] === this.currPlayer) winningLine.push([x, y]);
        }
        return winningLine;
    }

    isNextPlacement(r: number, c: number): boolean {
        let x = this.R - 1;
        for (; x >= 0; x--) {
            if (this.board[x][c] === Player.Empty) break;
        }
        return x == r;
    }

    // return true if successfully placed, else false
    place(c: number): boolean {
        if (this.winner !== null) return false;

        let r = this.R - 1;
        for (; r >= 0; r--) {
            if (this.board[r][c] === Player.Empty) break;
        }

        if (r == -1) return false;

        this.board[r][c] = this.currPlayer;
        this.lastCellPlaced = [r, c]
        
        const [isWin, dir] = this.checkWin(r, c);
        if (isWin) {
            this.winner = this.currPlayer;
            this.winningLine = this.getWinningLine(r, c, dir as number[]);
        } else {
            this.currPlayer = (this.currPlayer === Player.P0) ? Player.P1 : Player.P0;
        }

        return true;

    }

    reset(): void {
        this.board = Array.from({ length: this.R }, () => Array.from({ length: this.C }, () => Player.Empty));
        this.currPlayer = Player.P0;
        this.lastCellPlaced = null;
        this.winner = null;
        this.winningLine = [];
    }
}