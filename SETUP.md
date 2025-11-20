# Quick Setup Guide

## Step-by-Step Installation

### 1. Database Setup (phpMyAdmin)

1. Open phpMyAdmin in your browser
2. Click on "SQL" tab
3. Copy and paste the entire content from `database/schema.sql`
4. Click "Go" to execute
5. Verify the database `could_bi` is created with 4 tables

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file (Windows PowerShell)
Copy-Item .env.example .env

# Or manually create .env with:
# DB_HOST=127.0.0.1
# DB_USER=root
# DB_PASSWORD=
# DB_NAME=could_bi
# DB_PORT=3306
# PORT=5000

# Start server
npm start
```

### 3. Frontend Setup

```bash
# Navigate to front folder
cd front

# Install dependencies
npm install

# Start development server
npm start
```

### 4. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## Troubleshooting

### Database Connection Failed
- Make sure MariaDB is running
- Check if database `could_bi` exists
- Verify credentials in `backend/.env`

### Port Already in Use
- Change PORT in `backend/.env` to another port (e.g., 5001)
- Update `front/src/config.js` with new API URL

### CORS Errors
- Ensure backend server is running
- Check `backend/server.js` has CORS enabled

## Sample Data

The schema includes sample data for:
- 6 classes
- 8 subjects
- 10 students
- Multiple absence records across 6 months

You can add more data via phpMyAdmin or through the API.

