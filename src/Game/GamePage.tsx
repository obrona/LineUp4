import { GameContext, GameState, useGame } from "../hooks/useGame";
import { StartGamePage } from "./StartGamePage";

export function GamePage() {
  const data = useGame();
  const { game_state } = data;
  
  function renderPage() {
    switch (game_state) {
      case GameState.Start:
        return <StartGamePage />
      
      case GameState.Playing:
        return <div>LineUp4</div>
    }
  }

  return (
    <GameContext value={data}>
      {renderPage()}
    </GameContext>
  )
}