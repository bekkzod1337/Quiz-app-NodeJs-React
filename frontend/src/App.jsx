import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home'; // Home sahifasi
import TestDetailPage from './components/TestDetailsPage'; // Testni ko'rsatish sahifasi

const App = () => {
  return (
    
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} /> 
        <Route path="/tests/category/:categoryId/tests/:testId" element={<TestDetailPage />} />
      </Routes>
    </Router>
  );
};

export default App;
