# StudyMate AI – Personalized AI Tutor

StudyMate AI is an AI-powered learning assistant designed to help JEE and NEET aspirants understand difficult concepts through simple, structured, and student-friendly explanations.

The goal is to make learning easier by breaking complex topics into smaller steps with examples and important takeaways.

## Features

- AI-powered tutoring using Google Gemini.
- Step-by-step explanations of academic concepts.
- Designed for JEE and NEET preparation.
- Markdown-formatted answers.
- Mathematical equation rendering using KaTeX.
- Input validation for student questions.
- Loading indicators and error handling.
- Learning dashboard with performance visualizations.

## Technology Stack

### Frontend
- React.js
- Vite
- CSS
- React Markdown
- KaTeX

### Backend
- Node.js
- Express.js
- Google Gemini API

### Database
- MongoDB Atlas
- Mongoose

## Project Structure

```text
StudyMate-AI/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── models/
│   │   └── Question.js
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account
- Google Gemini API key

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd StudyMate-AI
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder.

Add:

```env
GEMINI_API_KEY=your_gemini_api_key
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder values with your own credentials. Never upload your `.env` file to GitHub.

### 5. Run the backend

From the server directory:

```bash
npm start
```

The backend runs on:

`http://localhost:5000`

### 6. Run the frontend

From the client directory, open another terminal:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Documentation

### Ask the AI Tutor

**Endpoint:** `POST /api/tutor/ask`

Example request:

```json
{
  "question": "Explain Newton's three laws of motion."
}
```

The API sends the question to Google Gemini and returns an AI-generated explanation.

## AI-Assisted Development – Code0


Code0 was used as part of the development workflow to explore AI-assisted software engineering.

The following activities should be documented with the actual prompts, suggestions, independent verification, and outcomes from the development process:

- Code explanation and understanding.
- Backend code review.
- Input validation and error-handling review.
- Debugging assistance.

## Future Enhancements

- Persistent student learning history.
- Personalized study plans.
- Voice-based tutoring.
- Topic-wise quizzes.
- Advanced student performance analytics.

## Author

**Kopanathi Sri Vennela**

Computer Science and Engineering Student

## Project Status

Working MVP with an AI-powered question-and-answer interface. Some planned features and database persistence may require further development.
## Screenshots

### StudyMate AI Dashboard
![Dashboard](client/public/screenshots/dashboard.png)

### AI Tutor Response
![AI Tutor](client/public/screenshots/tutor-response.png)
---

## AI Development Experience – Code0 
## Code0 Development Activities

During the development of StudyMate AI, I used the Code0 VS Code extension as a development assistant to understand the codebase, review backend implementation, and examine database integration. I independently checked the suggestions against the application code and tested the relevant workflows.

### Activity 1: Understanding the Backend Workflow

- **Task:** Understand how the backend processes AI tutor questions.
- **Code0 assistance:** Asked Code0 to explain the Express backend workflow, including receiving a question, sending it to the Gemini API, and returning the generated response.
- **Independent verification:** Reviewed `server/index.js` and compared the explanation with the implemented request-response flow.
- **Outcome:** Improved my understanding of how the React frontend communicates with the Express backend and Gemini API.

### Activity 2: Reviewing API Input Validation

- **Task:** Review the validation implemented in the AI tutor API.
- **Code0 assistance:** Asked Code0 to examine the `POST /api/tutor/ask` endpoint for empty questions, invalid input types, and questions exceeding the 1000-character limit.
- **Independent verification:** Compared the suggestions with the backend validation logic and tested valid and invalid question inputs.
- **Outcome:** Better understood API input validation and how invalid requests should be handled.

### Activity 3: Reviewing MongoDB Integration

- **Task:** Understand and review how tutor questions and generated answers are stored.
- **Code0 assistance:** Asked Code0 to review the Mongoose model and database-saving logic used by the backend.
- **Independent verification:** Inspected the `Question` model and the database operation in the API endpoint. Checked MongoDB Atlas to verify whether records were being stored.
- **Outcome:** Improved my understanding of MongoDB integration, Mongoose models, and database operations.

### Summary of AI-Assisted Development

Code0 helped me understand and review parts of the application during development. I used its suggestions as guidance rather than accepting them without checking. I reviewed the relevant code and tested the application to understand how the implemented functionality worked.