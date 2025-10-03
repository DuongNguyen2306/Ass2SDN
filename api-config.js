const axios = require('axios');

// API Configuration
const API_BASE_URL = 'http://localhost:3000';

// Create axios instance for API calls
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// API Examples for testing
const examples = {
  // Quiz operations
  getAllQuizzes: () => api.get('/quizzes'),
  getQuizById: (id) => api.get(`/quizzes/${id}`),
  createQuiz: (quizData) => api.post('/quizzes', quizData),
  updateQuiz: (id, quizData) => api.put(`/quizzes/${id}`, quizData),
  deleteQuiz: (id) => api.delete(`/quizzes/${id}`),
  
  // Question operations
  getAllQuestions: () => api.get('/questions'),
  getQuestionById: (id) => api.get(`/questions/${id}`),
  createQuestion: (questionData) => api.post('/questions', questionData),
  updateQuestion: (id, questionData) => api.put(`/questions/${id}`, questionData),
  deleteQuestion: (id) => api.delete(`/questions/${id}`),
  
  // Quiz-Question operations
  addQuestionToQuiz: (quizId, questionId) => api.post(`/quizzes/${quizId}/question`, { questionId }),
  addQuestionsToQuiz: (quizId, questionIds) => api.post(`/quizzes/${quizId}/questions`, { questionIds }),
  getPopulatedQuiz: (quizId) => api.get(`/quizzes/${quizId}/populate`),
  
  // System operations
  getApiInfo: () => api.get('/api/info'),
  healthCheck: () => api.get('/health')
};

module.exports = {
  api,
  examples,
  API_BASE_URL
};
