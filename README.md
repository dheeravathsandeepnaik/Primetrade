# Scalable Web App (Assignment)

## Overview
This project contains a scalable web application with authentication and a dashboard, built with React (Frontend) and Express (Backend).

## Features
- **Frontend**: React (Vite), JavaScript, TailwindCSS, Shadcn-inspired UI, Axios, AuthContext, React Router.
- **Backend**: Node.js, Express, MongoDB, JWT Authentication, Bcrypt.
- **Functionality**: Register, Login, Protected Dashboard, Task CRUD.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB connection URI

### Backend Setup
1. Navigate to `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   - Check `.env` file.
   - Update `MONGODB_URI` with your actual MongoDB connection string.
   ```env
   PORT=5001
   MONGODB_URI=your_mongodb_uri_here
   JWT_SECRET=your_secret_key
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5001`.

### Frontend Setup
1. Navigate to `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies (if not already):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Client will run on `http://localhost:5173` (Vite default).

## API Documentation

### Auth
- `POST /api/auth/register`: Register a new user.
  - Body: `{ username, email, password }`
- `POST /api/auth/login`: Login user.
  - Body: `{ email, password }`
- `GET /api/auth/user`: Get current user info (requires x-auth-token header).

### Tasks
- `GET /api/tasks`: Get all tasks for user.
- `POST /api/tasks`: Create a task.
  - Body: `{ title, description }`
- `PUT /api/tasks/:id`: Update a task.
  - Body: `{ title, description, completed }`
- `DELETE /api/tasks/:id`: Delete a task.
