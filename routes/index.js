const express = require('express');
const axios = require('axios');
const router = express.Router();

// API Configuration - Connect to your existing backend
const API_BASE_URL = 'http://localhost:3000';

// Create axios instance for API calls
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Home page
router.get('/', (req, res) => {
  res.render('index', { 
    title: 'Question Bank Management System',
    message: 'Welcome to the Question Bank Management System'
  });
});

// API Info endpoint
router.get('/api/info', async (req, res) => {
  try {
    const response = await api.get('/api/info');
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching API info:', error.message);
    res.status(500).json({ error: 'Failed to fetch API info' });
  }
});

// Health check endpoint
router.get('/health', async (req, res) => {
  try {
    const response = await api.get('/health');
    res.json(response.data);
  } catch (error) {
    console.error('Error checking health:', error.message);
    res.status(500).json({ error: 'Health check failed' });
  }
});

module.exports = router;
