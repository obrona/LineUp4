import { useContext } from "react";
import { GameContext } from "../hooks/useGame";
import styles from './PlayGamePage.module.css';
import { Typography, Link } from "@mui/material";
import { Player } from '../LineUp4/LineUp4.ts';

function getColor(p: Player): string {
  switch (p) {
    case Player.P0:
      return 'red';

    case Player.P1:
      return 'yellow';

    default:
      return 'white';
  }
}

function Cell(props: any) {
  const { r, c } = props;
  const data = useContext(GameContext)!;
  const { gameRef, setUpdate } = data;
  const { board } = gameRef.current;
  const player = board[r][c];

  function executeMove() {
    if (player !== Player.Empty || gameRef.current.winner) return;
    gameRef.current.place(c);
    setUpdate(up => !up);
  }
 
  return (
    <div className={styles.cell}>
      <div 
        style={{backgroundColor: getColor(player)}}
        onClick={() => executeMove()}
      />
    </div>
  )
}

function GameBoard() {
  return (
    <div className={styles.gameBoard}>
      {Array.from({ length: 42}).map((_, i) => {
        const r = Math.floor(i / 7);
        const c = i % 7;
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
              Player {gameRef.current.winner} wins!&nbsp;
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