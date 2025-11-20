# Quick Start Guide - Get Dashboard Running

## Prerequisites Check
- ✅ Node.js installed
- ✅ MySQL/MariaDB running
- ✅ phpMyAdmin accessible

## Step 1: Database Setup (5 minutes)

1. **Open phpMyAdmin**
2. **Click SQL tab**
3. **Copy and paste** the entire content from `database/schema.sql`
4. **Click Go** to execute
5. **Verify**: Database `bi` should be created with 4 tables

## Step 2: Insert Sample Data (2 minutes)

1. **In phpMyAdmin**, select database `bi`
2. **Click SQL tab** again
3. **Copy and paste** sample data (see below or create your own)
4. **Click Go**

### Quick Sample Data (Copy this):
```sql
USE bi;

-- Insert 3 classes
INSERT INTO classes (class_name, grade_level, academic_year) VALUES
('Class 9A', 'Grade 9', '2024-2025'),
('Class 10A', 'Grade 10', '2024-2025'),
('Class 11A', 'Grade 11', '2024-2025');

-- Insert 5 subjects
INSERT INTO subjects (subject_name, subject_code, icon) VALUES
('Mathematics', 'MATH', '📐'),
('Science', 'SCI', '🔬'),
('English', 'ENG', '📚'),
('History', 'HIS', '📜'),
('Geography', 'GEO', '🌍');

-- Insert 5 students
INSERT INTO students (name, email, student_id, class_id) VALUES
('John Smith', 'john@school.edu', 'STU001', 1),
('Emma Johnson', 'emma@school.edu', 'STU002', 1),
('Michael Brown', 'michael@school.edu', 'STU003', 2),
('Sarah Davis', 'sarah@school.edu', 'STU004', 2),
('David Wilson', 'david@school.edu', 'STU005', 3);

-- Insert 10 absences
INSERT INTO absences (student_id, subject_id, date, hours, reason) VALUES
(1, 1, '2024-01-15', 2.0, 'Illness'),
(1, 3, '2024-01-16', 1.5, 'Illness'),
(2, 2, '2024-02-10', 3.0, 'Family emergency'),
(3, 1, '2024-02-20', 2.5, 'Medical appointment'),
(4, 4, '2024-03-05', 1.0, 'Personal'),
(5, 1, '2024-03-15', 2.0, 'Illness'),
(1, 2, '2024-04-10', 2.5, 'Illness'),
(2, 1, '2024-04-20', 2.0, 'Medical appointment'),
(3, 3, '2024-05-10', 1.5, 'Illness'),
(4, 1, '2024-06-05', 3.0, 'Family emergency');
```

## Step 3: Backend Setup (2 minutes)

1. **Open terminal/PowerShell**
2. **Navigate to backend folder**:
   ```bash
   cd backend
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Create .env file**:
   - Create file named `.env` in `backend/` folder
   - Add this content:
   ```
   DB_HOST=127.0.0.1
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=bi
   DB_PORT=3306
   PORT=5000
   ```
   - **Note**: If you have a MySQL password, add it to `DB_PASSWORD=`

5. **Start backend server**:
   ```bash
   npm start
   ```
   
   **You should see**:
   ```
   ✅ Database connected successfully
   🚀 Server running on http://localhost:5000
   ```

6. **Keep this terminal open!**

## Step 4: Frontend Setup (2 minutes)

1. **Open NEW terminal/PowerShell** (keep backend running)
2. **Navigate to front folder**:
   ```bash
   cd front
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start frontend**:
   ```bash
   npm start
   ```

5. **Browser should automatically open** at http://localhost:3000

## Step 5: Verify It Works

You should see:
- ✅ Navigation bar with "Overview", "Monthly Trends", "Risk Detection"
- ✅ Dashboard with KPI cards showing numbers
- ✅ Charts displaying data
- ✅ No error messages

## If Something Goes Wrong

### Backend not starting?
- Check if port 5000 is already in use
- Verify `.env` file exists in `backend/` folder
- Check database connection error message

### Frontend shows error?
- Check if backend is running (http://localhost:5000/health)
- Open browser console (F12) and check for errors
- Verify API calls in Network tab

### No data showing?
- Check if database has data: `SELECT COUNT(*) FROM absences;`
- Verify database name is `bi` in `.env` file
- Check backend console for database errors

## Test Backend API

Open in browser:
- http://localhost:5000/health (should show OK)
- http://localhost:5000/api/overview (should show JSON data)

## You're Done! 🎉

The dashboard should now be fully functional. You can:
- View overview statistics
- See monthly trends
- Check risk detection
- Navigate between pages

