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

// GET /quizzes - List all quizzes
router.get('/', async (req, res) => {
  try {
    const response = await api.get('/quizzes');
    res.render('quiz/list', { 
      title: 'Quiz List',
      quizzes: response.data.data || response.data
    });
  } catch (error) {
    console.error('Error fetching quizzes:', error.message);
    res.render('quiz/list', { 
      title: 'Quiz List',
      quizzes: [],
      error: 'Failed to load quizzes'
    });
  }
});

// GET /quizzes/create - Show create quiz form
router.get('/create', (req, res) => {
  res.render('quiz/create', { 
    title: 'Create New Quiz'
  });
});

// POST /quizzes - Create new quiz
router.post('/', async (req, res) => {
  try {
    const { title, description, questions } = req.body;
    const quizData = {
      title,
      description,
      questions: questions ? questions.split(',').map(q => q.trim()) : []
    };
    
    const response = await api.post('/quizzes', quizData);
    res.redirect('/quizzes');
  } catch (error) {
    console.error('Error creating quiz:', error.message);
    res.render('quiz/create', { 
      title: 'Create New Quiz',
      error: 'Failed to create quiz. Please try again.'
    });
  }
});

// GET /quizzes/:id - Show quiz details
router.get('/:id', async (req, res) => {
  try {
    const response = await api.get(`/quizzes/${req.params.id}`);
    res.render('quiz/details', { 
      title: 'Quiz Details',
      quiz: response.data.data || response.data
    });
  } catch (error) {
    console.error('Error fetching quiz:', error.message);
    res.redirect('/quizzes');
  }
});

// GET /quizzes/:id/edit - Show edit quiz form
router.get('/:id/edit', async (req, res) => {
  try {
    const response = await api.get(`/quizzes/${req.params.id}`);
    res.render('quiz/edit', { 
      title: 'Edit Quiz',
      quiz: response.data.data || response.data
    });
  } catch (error) {
    console.error('Error fetching quiz for edit:', error.message);
    res.redirect('/quizzes');
  }
});

// PUT /quizzes/:id - Update quiz
router.put('/:id', async (req, res) => {
  try {
    const { title, description, questions } = req.body;
    const quizData = {
      title,
      description,
      questions: questions ? questions.split(',').map(q => q.trim()) : []
    };
    
    const response = await api.put(`/quizzes/${req.params.id}`, quizData);
    res.redirect('/quizzes');
  } catch (error) {
    console.error('Error updating quiz:', error.message);
    res.redirect(`/quizzes/${req.params.id}/edit`);
  }
});

// DELETE /quizzes/:id - Delete quiz
router.delete('/:id', async (req, res) => {
  try {
    const response = await api.delete(`/quizzes/${req.params.id}`);
    res.redirect('/quizzes');
  } catch (error) {
    console.error('Error deleting quiz:', error.message);
    res.redirect('/quizzes');
  }
});

// POST /quizzes/:id/question - Add single question to quiz
router.post('/:id/question', async (req, res) => {
  try {
    const { questionId } = req.body;
    const response = await api.post(`/quizzes/${req.params.id}/question`, { questionId });
    res.redirect(`/quizzes/${req.params.id}`);
  } catch (error) {
    console.error('Error adding question to quiz:', error.message);
    res.redirect(`/quizzes/${req.params.id}`);
  }
});

// POST /quizzes/:id/questions - Add multiple questions to quiz
router.post('/:id/questions', async (req, res) => {
  try {
    const { questionIds } = req.body;
    const response = await api.post(`/quizzes/${req.params.id}/questions`, { questionIds });
    res.redirect(`/quizzes/${req.params.id}`);
  } catch (error) {
    console.error('Error adding questions to quiz:', error.message);
    res.redirect(`/quizzes/${req.params.id}`);
  }
});

// GET /quizzes/:id/populate - Get quiz with questions containing keyword "capital"
router.get('/:id/populate', async (req, res) => {
  try {
    const response = await api.get(`/quizzes/${req.params.id}/populate`);
    res.render('quiz/details', { 
      title: 'Quiz Details (Populated)',
      quiz: response.data.data || response.data
    });
  } catch (error) {
    console.error('Error fetching populated quiz:', error.message);
    res.redirect(`/quizzes/${req.params.id}`);
  }
});

module.exports = router;
