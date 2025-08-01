import React, { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Paper,
  Typography,
  Link,
} from '@mui/material';
import { Person, Email, Lock } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import Background from './Background';

const Register = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch('http://localhost:3001/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        console.log('Registration successful');
        navigate('/');
      } else {
        const error = await response.json();
        setErrorMessage(error.message || "Ro'yxatdan o'tishda xato.");
      }
    } catch (error) {
      console.error('Registration failed:', error);
      setErrorMessage("Server bilan bog‘lanishda xato yuz berdi.");
    }
  };

  const handleNavigateToLogin = () => {
    navigate('/login');
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      sx={{ position: 'relative', backgroundColor: '#0D1117' }}
    >
      <Background />

      <Paper
        elevation={6}
        sx={{
          padding: 4,
          width: '100%',
          maxWidth: '400px',
          backgroundColor: 'rgba(13, 17, 23, 0.95)',
          border: '1px solid #00C8FF',
          borderRadius: 3,
          boxShadow: '0 0 15px #00C8FF',
          color: '#E0F7FA',
          backdropFilter: 'blur(6px)',
        }}
      >
        <Typography variant="h5" align="center" gutterBottom sx={{ color: '#00C8FF' }}>
          Ro'yxatdan o'tish
        </Typography>

        <form onSubmit={handleRegisterSubmit}>
          <Box display="flex" alignItems="flex-end" marginBottom={2}>
            <Person sx={{ color: '#00C8FF', marginRight: 1 }} />
            <TextField
              name="first_name"
              label="Ism"
              variant="standard"
              fullWidth
              required
              InputLabelProps={{ style: { color: '#00C8FF' } }}
              InputProps={{ style: { color: '#E0F7FA' } }}
            />
          </Box>

          <Box display="flex" alignItems="flex-end" marginBottom={2}>
            <Person sx={{ color: '#00C8FF', marginRight: 1 }} />
            <TextField
              name="second_name"
              label="Familiya"
              variant="standard"
              fullWidth
              required
              InputLabelProps={{ style: { color: '#00C8FF' } }}
              InputProps={{ style: { color: '#E0F7FA' } }}
            />
          </Box>

          <Box display="flex" alignItems="flex-end" marginBottom={2}>
            <Email sx={{ color: '#00C8FF', marginRight: 1 }} />
            <TextField
              name="email"
              label="Email"
              type="email"
              variant="standard"
              fullWidth
              required
              InputLabelProps={{ style: { color: '#00C8FF' } }}
              InputProps={{ style: { color: '#E0F7FA' } }}
            />
          </Box>

          <Box display="flex" alignItems="flex-end" marginBottom={2}>
            <Lock sx={{ color: '#00C8FF', marginRight: 1 }} />
            <TextField
              name="password"
              label="Parol"
              type="password"
              variant="standard"
              fullWidth
              required
              InputLabelProps={{ style: { color: '#00C8FF' } }}
              InputProps={{ style: { color: '#E0F7FA' } }}
            />
          </Box>

          {errorMessage && (
            <Typography color="error" align="center" marginBottom={2}>
              {errorMessage}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              marginTop: 2,
              backgroundColor: '#00C8FF',
              color: '#0D1117',
              fontWeight: 'bold',
              ':hover': { background: '#007DA6' },
            }}
          >
            Ro'yxatdan o'tish
          </Button>
        </form>

        <Typography variant="body2" align="center" sx={{ marginTop: 2, color: '#E0F7FA' }}>
          Akkauntingiz bormi?{' '}
          <Link
            onClick={handleNavigateToLogin}
            sx={{
              cursor: 'pointer',
              color: '#00C8FF',
              ':hover': { textDecoration: 'underline', color: '#007DA6' },
            }}
          >
            Kirish
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Register;
