import Button from '@mui/material/Button';
import coverImg from '../assets/cover.svg';

export default function Cover() {
  return (
    <div style={{
      backgroundColor: 'white',
      border: '2px solid black',
      borderRadius: 10,
      padding: '10px',
      maxWidth: '100%',
      boxSizing: 'border-box',
    }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <div style={{ flex: '1 1 300px', padding: '10px' }}>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold' ,margin: 0 }}>EXAMS TIME</p>
          <p style={{marginTop : 0}}>Here we are, Are you ready to fight? Don't worry, we prepared some tips to be ready for your exams.</p>
          <p style={{ margin: '5px 0', color: "#666" }}>
            <i>"Nothing happens until something moves" — Albert Einstein</i>
          </p>
          <Button variant="contained" sx={{ backgroundColor: "#4ecbc5" }}>
            View exams tips
          </Button>
        </div>

        <div style={{
          flex: '1 1 300px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '10px',
        }}>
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
        </div>
      </div>
    </div>
  );
}
