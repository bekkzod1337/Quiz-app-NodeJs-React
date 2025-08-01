import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/nt-logo.png';

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
    navigate('/register');
  };

  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#0D1117', boxShadow: '0 0 10px #00C8FF' }}>
      <Toolbar>
        <img src={logo} alt="NT Logo" style={{ width: 50, height: 50, marginRight: 16, filter: 'drop-shadow(0 0 3px #00C8FF)' }} />
        <Typography variant="h6" sx={{ flexGrow: 1, color: '#00C8FF', fontWeight: 'bold' }}>
          NT Quiz
        </Typography>
        <Button
          color="inherit"
          onClick={handleLogout}
          sx={{
            color: '#00C8FF',
            fontWeight: 'bold',
            border: '1.5px solid #00C8FF',
            borderRadius: 2,
            paddingX: 2,
            ':hover': {
              backgroundColor: '#007DA6',
              borderColor: '#007DA6',
              color: '#E0F7FA',
            },
          }}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
