import { useState, useRef, createContext } from "react";
import { LineUp4 } from "../LineUp4/LineUp4";

export enum GameState {
  Start = 0,
  Playing = 1,
}

export function useGame() {
  const [update, setUpdate] = useState<boolean>(false);
  const [game_state, setGameState] = useState<GameState>(GameState.Start);
  const [player0_name, setPlayer0_name] = useState<string>('');
  const [player1_name, setPlayer1_name] = useState<string>('');
  
  // game data is stored in a ref, so when updating game data, change setUpdate to trigger rerender.
  const gameRef = useRef<LineUp4>(new LineUp4);

  function setPlayerNames(p0_name: string, p1_name: string): void {
    setPlayer0_name(p0_name);
    setPlayer1_name(p1_name);
    gameRef.current.reset();
    setGameState(GameState.Playing);
    setUpdate(up => !up);
  }

  return {
    game_state,
    player0_name,
    player1_name,
    gameRef,
    setUpdate,
    setPlayerNames,
  }
}

export const GameContext = createContext<ReturnType<typeof useGame> | null>(null);