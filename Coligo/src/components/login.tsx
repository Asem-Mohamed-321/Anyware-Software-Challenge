import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {jwtDecode} from 'jwt-decode';
import { useTranslation } from 'react-i18next';



const Login: React.FC = () => {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ username: false, password: false });
  const navigate = useNavigate();
  const{ t } = useTranslation();

  const handleSubmit = async () => {
    const newErrors = {
      username: username.trim() === '',
      password: password.trim() === ''
    };
    setErrors(newErrors);
    if (newErrors.username || newErrors.password) return;

    try {
      const res = await axios.post('http://localhost:3001/login', {
        username,
        password
      });
        const token = res.data.token;
        const decoded: { exp: number } = jwtDecode(token);

        localStorage.setItem("token", token);
        localStorage.setItem("username", username);
        localStorage.setItem('tokenExp', decoded.exp.toString());

      toast.success('Login successful!');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err: any) {
      toast.error(err.response?.data || 'Login failed');
    }
  };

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
      <Typography variant="h5" mb={3}>{t('login')}</Typography>
      <TextField
        label={t('username')}
        fullWidth
        margin="normal"
        error={errors.username}
        helperText={errors.username ? "Username is required" : ""}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <TextField
        label={t('password')}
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
        {t('login')}
      </Button>
      <Typography mt={2}>
        {/* Don’t have an account?{' '} */}
        {t('noAccountLogin')} {' '}
        <span
          style={{ color: 'blue', cursor: 'pointer' }}
          onClick={() => navigate('/register')}
        >
          {t('register')}
        </span>
      </Typography>

      {/* Toast container for notifications */}
      <ToastContainer position="top-right" autoClose={5000} />
    </Box>
  );
};

export default Login;
