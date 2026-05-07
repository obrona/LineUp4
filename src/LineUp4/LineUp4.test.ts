import { test, expect } from 'vitest';
import { LineUp4, Player } from './LineUp4';

test('simple horizontal player 0 win', () => {
    const game = new LineUp4();
    let placed = true;
    for (let i = 0; i < 4; i++) {
        game.place(i);
        placed = game.place(i);
    }

    expect(game.winner).toBe(Player.P0);
    expect(placed).toBeFalsy();
    expect(game.winningLine).toHaveLength(4);
    expect(game.winningLine).toEqual(expect.arrayContaining([[5,0],[5,1],[5,2],[5,3]]));
    expect(game.lastCellPlaced).toEqual([5, 3]);
}); 

test('simple vertical player 0 win', () => {
    const game = new LineUp4();
    let placed = true;
    for (let i = 0; i < 4; i++) {
        game.place(0);
        placed = game.place(1);
    }

    expect(game.winner).toBe(Player.P0);
    expect(placed).toBeFalsy();
    expect(game.winningLine).toHaveLength(4);
    expect(game.winningLine).toEqual(expect.arrayContaining([[5,0],[4,0],[3,0],[2,0]]));
    expect(game.lastCellPlaced).toEqual([2, 0]);
})


