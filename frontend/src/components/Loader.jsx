import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

const Loader = ({
  message = 'Yuklanmoqda...',
  color = '#00C8FF',  // Oldingi kodlarga mos ko'k rang
  size = 70,
  thickness = 6,
}) => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      textAlign="center"
      sx={{ backgroundColor: '#0D1117' }} // Orqa fonni qorong'i qilib qo'ydim
    >
      <CircularProgress
        size={size}
        thickness={thickness}
        sx={{
          color,
          animationDuration: '1500ms', // Animatsiyani sekinlashtiradi (default 800ms)
        }}
      />
      <Typography
        variant="h6"
        sx={{ marginTop: 2, color, fontWeight: 'bold', letterSpacing: 1 }}
      >
        {message}
      </Typography>
    </Box>
  );
};

export default Loader;
