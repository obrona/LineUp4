import { useNavigate } from 'react-router'
import styles from './LandingPage.module.css'
import { Button } from '@mui/material';

export function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className={styles.main}>
      <h3>Line Up 4</h3>
      <Button variant='outlined' onClick={() => navigate('../game')}>Play</Button>
    </div>
  )
}