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

// GET /questions - List all questions
router.get('/', async (req, res) => {
  try {
    const response = await api.get('/questions');
    res.render('questions/list', { 
      title: 'Question List',
      questions: response.data.data || response.data
    });
  } catch (error) {
    console.error('Error fetching questions:', error.message);
    res.render('questions/list', { 
      title: 'Question List',
      questions: [],
      error: 'Failed to load questions'
    });
  }
});

// GET /questions/create - Show create question form
router.get('/create', (req, res) => {
  res.render('questions/create', { 
    title: 'Create New Question'
  });
});

// POST /questions - Create new question
router.post('/', async (req, res) => {
  try {
    const { text, options, correctAnswerIndex, keywords } = req.body;
    const questionData = {
      text,
      options: options ? options.split(',').map(opt => opt.trim()) : [],
      correctAnswerIndex: parseInt(correctAnswerIndex),
      keywords: keywords ? keywords.split(',').map(k => k.trim()) : []
    };
    
    const response = await api.post('/questions', questionData);
    res.redirect('/questions');
  } catch (error) {
    console.error('Error creating question:', error.message);
    res.render('questions/create', { 
      title: 'Create New Question',
      error: 'Failed to create question. Please try again.'
    });
  }
});

// GET /questions/:id - Show question details
router.get('/:id', async (req, res) => {
  try {
    const response = await api.get(`/questions/${req.params.id}`);
    res.render('questions/details', { 
      title: 'Question Details',
      question: response.data.data || response.data
    });
  } catch (error) {
    console.error('Error fetching question:', error.message);
    res.redirect('/questions');
  }
});

// GET /questions/:id/edit - Show edit question form
router.get('/:id/edit', async (req, res) => {
  try {
    const response = await api.get(`/questions/${req.params.id}`);
    res.render('questions/edit', { 
      title: 'Edit Question',
      question: response.data.data || response.data
    });
  } catch (error) {
    console.error('Error fetching question for edit:', error.message);
    res.redirect('/questions');
  }
});

// PUT /questions/:id - Update question
router.put('/:id', async (req, res) => {
  try {
    const { text, options, correctAnswerIndex, keywords } = req.body;
    const questionData = {
      text,
      options: options ? options.split(',').map(opt => opt.trim()) : [],
      correctAnswerIndex: parseInt(correctAnswerIndex),
      keywords: keywords ? keywords.split(',').map(k => k.trim()) : []
    };
    
    const response = await api.put(`/questions/${req.params.id}`, questionData);
    res.redirect('/questions');
  } catch (error) {
    console.error('Error updating question:', error.message);
    res.redirect(`/questions/${req.params.id}/edit`);
  }
});

// DELETE /questions/:id - Delete question
router.delete('/:id', async (req, res) => {
  try {
    const response = await api.delete(`/questions/${req.params.id}`);
    res.redirect('/questions');
  } catch (error) {
    console.error('Error deleting question:', error.message);
    res.redirect('/questions');
  }
});

module.exports = router;
