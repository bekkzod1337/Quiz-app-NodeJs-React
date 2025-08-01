import React, { useEffect, useState } from 'react';
import { Box, Typography, Container, Grid, Card, CardContent } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/login');
    } else {
      fetchCategories();
    }
  }, [navigate]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('http://localhost:3001/categories');
      if (!response.ok) {
        throw new Error('Failed to fetch categories');
      }
      const data = await response.json();
      setCategories(data.categories || []);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Box sx={{ backgroundColor: '#0D1117', minHeight: '100vh', color: '#E0F7FA' }}>
      <Header />

      <Container sx={{ marginTop: 4 }}>
        <Typography variant="h4" align="center" sx={{ color: '#00C8FF', fontWeight: 'bold' }}>
          Welcome to the Home Page!
        </Typography>
        <Typography variant="body1" align="center" sx={{ marginTop: 2, color: '#A0D8EF' }}>
          Bu yerda sizning reklamanggiz bo'lishi mumkin edi!
        </Typography>

        {error && (
          <Box textAlign="center" sx={{ marginTop: 5 }}>
            <Typography variant="h6" color="error">
              {error}
            </Typography>
          </Box>
        )}

        <Grid container spacing={3} sx={{ marginTop: 4 }}>
          {categories.map((category) => (
            <Grid item xs={12} sm={6} md={4} key={category.id}>
              <Card
                sx={{
                  backgroundColor: 'rgba(0, 200, 255, 0.1)',
                  border: '1.5px solid #00C8FF',
                  boxShadow: '0 0 10px #00C8FF',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: '0 0 20px #007DA6',
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    <Link
                      to={`/tests/category/${category.id}/tests/1`}
                      style={{ textDecoration: 'none', color: '#00C8FF' }}
                    >
                      {category.name}
                    </Link>
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Home;
