# Question Bank Management System - Assignment 2

## Overview
This is a frontend application for managing quizzes and questions, built with Express.js, EJS, and Handlebars templating engines, styled with Bootstrap 5.

## Features
- **Quiz Management**: Create, read, update, and delete quizzes
- **Question Management**: Create, read, update, and delete questions
- **Responsive Design**: Mobile-friendly interface using Bootstrap 5
- **Template Engines**: Uses EJS for dynamic content and Handlebars for layout

## Project Structure
```
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── routes/               # Route handlers
│   ├── index.js         # Home page routes
│   ├── quiz.js          # Quiz management routes
│   └── question.js      # Question management routes
├── views/               # Template files
│   ├── layouts/         # Handlebars layouts
│   │   └── main.hbs    # Main layout template
│   ├── partials/        # Partial templates
│   │   ├── header.hbs  # Header partial
│   │   ├── footer.hbs  # Footer partial
│   │   └── index.ejs   # Home page (EJS)
│   ├── quiz/           # Quiz templates (EJS)
│   │   ├── list.ejs    # Quiz list
│   │   ├── create.ejs  # Create quiz form
│   │   ├── details.ejs # Quiz details
│   │   └── edit.ejs    # Edit quiz form
│   └── questions/      # Question templates (EJS)
│       ├── list.ejs    # Question list
│       ├── create.ejs  # Create question form
│       ├── details.ejs # Question details
│       └── edit.ejs    # Edit question form
└── public/             # Static files
    └── css/
        └── style.css   # Custom styles
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure your backend API is running on `http://localhost:3000`

3. Start the frontend application:
```bash
npm start
```

The application will be available at `http://localhost:3001`

## API Integration

This frontend application connects to your existing backend API running on `http://localhost:3000`. The application acts as a frontend client that makes HTTP requests to your API endpoints:

### Quiz Endpoints
- `GET /quizzes` - Get all quizzes
- `POST /quizzes` - Create new quiz
- `GET /quizzes/:id` - Get quiz by ID
- `PUT /quizzes/:id` - Update quiz
- `DELETE /quizzes/:id` - Delete quiz

### Question Endpoints
- `GET /questions` - Get all questions
- `POST /questions` - Create new question
- `GET /questions/:id` - Get question by ID
- `PUT /questions/:id` - Update question
- `DELETE /questions/:id` - Delete question

### Additional Endpoints
- `GET /api/info` - Get API information
- `GET /health` - Health check
- `POST /quizzes/:id/question` - Add single question to quiz
- `POST /quizzes/:id/questions` - Add multiple questions to quiz
- `GET /quizzes/:id/populate` - Get quiz with filtered questions

## Usage

1. **Home Page**: Navigate to `http://localhost:3001` to see the dashboard
2. **Quiz Management**: 
   - View all quizzes at `/quizzes`
   - Create new quiz at `/quizzes/create`
   - Edit quiz at `/quizzes/:id/edit`
   - View quiz details at `/quizzes/:id`
3. **Question Management**:
   - View all questions at `/questions`
   - Create new question at `/questions/create`
   - Edit question at `/questions/:id/edit`
   - View question details at `/questions/:id`

## Technologies Used
- **Express.js** - Web framework
- **EJS** - Templating engine for dynamic content
- **Handlebars** - Templating engine for layouts
- **Bootstrap 5** - CSS framework
- **Axios** - HTTP client for API calls
- **Body Parser** - Middleware for parsing request bodies
- **Method Override** - Middleware for HTTP method override

## Assignment Requirements Met
- ✅ Uses EJS and Handlebars templating engines
- ✅ Bootstrap 5 for responsive UI
- ✅ CRUD operations for quizzes and questions
- ✅ Integration with Assignment 1 API
- ✅ Proper project structure as specified
- ✅ Beautiful and user-friendly interface
