import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

  return (
    <Box
      style={{
        minHeight: '100vh',
        background: '#f0f4f8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Container
        maxWidth="md"
        style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          padding: '40px',
          textAlign: 'center',
        }}
      >
        <Typography variant="h3" style={{ fontWeight: 700, marginBottom: '16px', color: '#333' }}>
          Welcome to <span style={{ color: '#4ecbc5' }}>Coligo</span>
        </Typography>
        <Typography variant="h6" style={{ color: '#555', marginBottom: '32px' }}>
          Your smart companion in student life. Sign up or log in to access helpful tools, tips, and resources to make your academic journey easier.
        </Typography>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            style={{ backgroundColor: '#4ecbc5', padding: '10px 24px', fontWeight: 600 }}
            onClick={()=>{navigate('/register')}}
          >
            Sign Up
          </Button>
          <Button
            variant="outlined"
            style={{ borderColor: '#4ecbc5', color: '#4ecbc5', padding: '10px 24px', fontWeight: 600 }}
            onClick={()=>{navigate('/login')}}
          >
            Login
          </Button>
        </div>
      </Container>
    </Box>
  );
}
