# Expense Tracker

A full-stack MERN (MongoDB, Express, React, Node.js) expense tracker application with full CRUD operations.

## Features

- Add, view, edit, and delete expenses
- Categorize expenses
- Track expense dates
- Responsive UI

## Setup Instructions

### Prerequisites

- Node.js
- MongoDB Atlas account (or local MongoDB)

### Backend Setup

1. Navigate to the Backend directory:
   ```
   cd Backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up MongoDB:
   - Create a MongoDB Atlas cluster or use local MongoDB
   - Update the `MONGO_URI` in `.env` with your connection string

4. Start the backend server:
   ```
   npm run dev
   ```

### Frontend Setup

1. Navigate to the Frontend directory:
   ```
   cd Frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open your browser and go to `http://localhost:5174`

## API Endpoints

- GET /api/expenses - Get all expenses
- POST /api/expenses - Create a new expense
- PUT /api/expenses/:id - Update an expense
- DELETE /api/expenses/:id - Delete an expense

## Technologies Used

- Frontend: React, Vite, Axios
- Backend: Node.js, Express, MongoDB, Mongoose
- Styling: CSS

## License

ISC