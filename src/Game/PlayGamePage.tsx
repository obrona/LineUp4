import { useContext, useEffect, useState, useRef } from "react";
import { GameContext } from "../hooks/useGame";
import styles from './PlayGamePage.module.css';
import { Typography } from "@mui/material";
import { Player } from '../LineUp4/LineUp4.ts';

function Cell(props: any) {
  const { r, c } = props;
  
  const data = useContext(GameContext)!;
  const { gameRef, setUpdate } = data;
  const { board, lastCellPlaced } = gameRef.current;
  const player = board[r][c];

  const [mouseEnter, setMouseEnter] = useState(false);

  const circleRef = useRef<HTMLDivElement>(null)

  function executeMove() {
    if (player !== Player.Empty || gameRef.current.winner || !gameRef.current.isNextPlacement(r, c)) return;
    gameRef.current.place(c);
    setUpdate(up => !up);
  }

  function whatColor(): string {
    if (player === Player.P0) return 'red';
    if (player === Player.P1) return 'yellow';
    if (mouseEnter && gameRef.current.isNextPlacement(r, c)) {
      return (gameRef.current.currPlayer === Player.P0) ? 'rgba(255, 0, 0, 0.5)' : 'rgba(255, 255, 0, 0.2)'; 
    }
    return 'transparent';
  }

  useEffect(() => {
    if (!lastCellPlaced || r !== lastCellPlaced[0] || c !== lastCellPlaced[1]) return;
    
    circleRef.current?.animate(
      [
        {transform: `translateY(-${64 * (r + 1)}px)`},
        {transform: 'translateY(0px)'},
      ],
      {
        duration: 400,
        iterations: 1,
      }
    )
    gameRef.current.lastCellPlaced = null;
    setUpdate(up => !up);
  }, [gameRef.current.lastCellPlaced]);
 
  return (
    <div className={styles.cell}>
      <div 
        ref={circleRef}
        onMouseEnter={() => setMouseEnter(true)}
        onMouseLeave={() => setMouseEnter(false)}
        style={{backgroundColor: whatColor()}}
        onClick={() => executeMove()}
      />
    </div>
  )
}

function GameBoard() {
  return (
    <div className={styles.gameBoard}>
      {Array.from({ length: 42}).map((_, i) => {
        const r = Math.floor(i / 7), c = i % 7;
        return <Cell r={r} c={c} />
      })}
    </div>
  )
}

export function PlayGamePage() {
  const data = useContext(GameContext)!;
  const { 
    player0_name, 
    player1_name,
    gameRef,
    setUpdate
  } = data;

  function resetGame() {
    gameRef.current.reset();
    setUpdate(up => !up);
  }

  return (
    <div className={styles.main}>
      <div className={styles.header}>
        <Typography>Player 0: {player0_name}</Typography>
        <Typography>vs</Typography>
        <Typography>Player 1: {player1_name}</Typography>
      </div>
      <div className={styles.body}>
        {
          gameRef.current.winner && 
            <Typography>
              Player {gameRef.current.winner === Player.P0 ? 0 : 1} wins!&nbsp;
              <span 
                style={{
                  color: 'blue',
                  cursor: 'pointer',
                }} 
                onClick={resetGame}
              >
                Replay
              </span>
            </Typography> 
        }
        
        <GameBoard />
      </div>
    </div>
  )
}