import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import { t } from 'i18next';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: '100vh',
        backgroundColor: '#f9f9f9',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '20px',
      }}
    >
      <h1 style={{ fontSize: '6rem', margin: 0, color: '#4ecbc5' }}>404</h1>
      <h2 style={{ fontSize: '2rem', margin: '10px 0' }}>{t('pageNotFound')}</h2>
      <p style={{ maxWidth: '400px', color: '#666' }}>
          {t('pageNotFoundMessage')}
      </p>
      <Button
        variant="contained"
        sx={{ mt: 2, backgroundColor: '#4ecbc5' }}
        onClick={() => navigate('/dashboard')}
      >
        {t('goHome')}
      </Button>
    </div>
  );
}
