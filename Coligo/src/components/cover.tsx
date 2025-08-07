import Button from '@mui/material/Button';
import coverImg from '../assets/cover.svg';
import ReusableCard from './ReusableCard';
import { useState,useEffect } from 'react';

export default function Cover() {

  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 600px)');
    const handleResize = () => setIsSmallScreen(mediaQuery.matches);
    handleResize(); // initialize on load
    mediaQuery.addEventListener('change', handleResize);

    return () => mediaQuery.removeEventListener('change', handleResize);
  }, []);

  return (
    <ReusableCard>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <div style={{ flex: '1 1 300px', padding: '10px' }}>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>EXAMS TIME</p>
          <p style={{ marginTop: 0 }}>
            Here we are, Are you ready to fight? Don't worry, we prepared some tips to be ready for your exams.
          </p>
          <p style={{ margin: '5px 0', color: '#666' }}>
            <i>"Nothing happens until something moves" — Albert Einstein</i>
          </p>
          <Button variant="contained" sx={{ backgroundColor: '#4ecbc5' }}>
            View exams tips
          </Button>
        </div>

        {!isSmallScreen && <div
          style={{
            flex: '1 1 300px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '10px',
          }}
        >
          <img
            src={coverImg}
            alt="Exams"
            style={{
              width: '100%',
              height: 'auto',
              maxWidth: '400px',
              objectFit: 'contain',
            }}
          />
        </div>}
      </div>
    </ReusableCard>
  );
}
