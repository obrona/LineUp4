import styles from './StartGamePage.module.css';
import { Button, TextField, Typography } from '@mui/material';
import { useContext, useState } from 'react';
import { GameContext } from '../hooks/useGame';
import { useNavigate } from 'react-router';

export function StartGamePage() {
  const data = useContext(GameContext)!
  const { setPlayerNames } = data;

  const [player0_name, setPlayer0_name] = useState('');
  const [player1_name, setPlayer1_name] = useState('');

  const navigate = useNavigate();

  function canStart() {
    return player0_name && player1_name;
  }

  return (
    <div className={styles.main}>
      <div className={styles.card}>
        <Typography>Type your names</Typography>
        <TextField 
          fullWidth
          label='Player 0 name' 
          value={player0_name}
          onChange={(ev) => setPlayer0_name(ev.target.value)}
        />
        <TextField 
          fullWidth
          label='Player 1 name' 
          value={player1_name}
          onChange={(ev) => setPlayer1_name(ev.target.value)}
        />
        {canStart() && 
          <Button 
            onClick={() => setPlayerNames(player0_name, player1_name)}
            variant='outlined'
          >
            Start
          </Button>}
        <Button variant='outlined' color='warning' onClick={() => navigate('/')}>Back</Button>
      </div>
    </div>
  )
}