import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Register: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ username: false, password: false });
  const navigate = useNavigate();

  const handleSubmit = async () => {
  const newErrors = {
    username: username.trim() === '',
    password: password.trim() === ''
  };
  setErrors(newErrors);
  if (newErrors.username || newErrors.password) return;

  try {
    const res = await axios.post('http://localhost:3001/register', {
      username,
      password
    });
    toast.success('Registration successful!');
    setTimeout(() => navigate('/login'), 1500); // optional redirect
  } catch (err: any) {
    toast.error(err.response?.data || 'Registration failed');
  }
};


  console.log(username)
  console.log(password)
  return (
    <Box 
      sx={{
        width: 400,
        margin: '100px auto',
        padding: 4,
        border: '1px solid #ccc',
        borderRadius: 2,
        textAlign: 'center',
      }}
    >
      <Typography variant="h5" mb={3}>Register</Typography>
      <TextField
        label="Username"
        fullWidth
        margin="normal"
        error={errors.username}
        helperText={errors.username ? "Username is required" : ""}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        error={errors.password}
        helperText={errors.password ? "Password is required" : ""}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={handleSubmit}
        sx={{ mt: 2 }}
      >
        Register
      </Button>
      <Typography mt={2}>
        Already have an account?{' '}
        <span
          style={{ color: 'blue', cursor: 'pointer' }}
          onClick={() => navigate('/login')}
        >
          Log in
        </span>
      </Typography>
    </Box>
    
  );
};

export default Register;
