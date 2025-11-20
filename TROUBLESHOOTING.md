# Troubleshooting Guide - Nothing Displaying on Screen

## Quick Checklist

### 1. Check if Frontend is Running
```bash
cd front
npm start
```
- Should open at http://localhost:3000
- Check browser console for errors (F12)

### 2. Check if Backend is Running
```bash
cd backend
npm start
```
- Should show: `🚀 Server running on http://localhost:5000`
- Should show: `✅ Database connected successfully`

### 3. Check Database Connection
- Open phpMyAdmin
- Verify database `bi` exists
- Check if tables exist: `classes`, `subjects`, `students`, `absences`
- Verify data exists in tables

### 4. Test Backend API
Open in browser or use curl:
```
http://localhost:5000/health
```
Should return: `{"status":"OK","message":"Server is running"}`

Test an API endpoint:
```
http://localhost:5000/api/overview
```

### 5. Check Browser Console
Press F12 in browser and check:
- **Console tab**: Look for red errors
- **Network tab**: Check if API calls are failing
- Common errors:
  - `Failed to fetch` = Backend not running or CORS issue
  - `404 Not Found` = Wrong API URL
  - `500 Internal Server Error` = Database connection issue

## Common Issues & Solutions

### Issue 1: Blank White Screen
**Cause**: React app not loading
**Solution**:
1. Check browser console for JavaScript errors
2. Verify `npm install` was run in `front/` folder
3. Clear browser cache and reload

### Issue 2: "Loading dashboard data..." Forever
**Cause**: API calls failing or backend not responding
**Solution**:
1. Check if backend is running: `http://localhost:5000/health`
2. Check browser Network tab (F12) for failed requests
3. Verify database connection in backend console
4. Check if database `bi` exists

### Issue 3: "Failed to fetch" Error
**Cause**: Backend server not running or CORS issue
**Solution**:
1. Start backend: `cd backend && npm start`
2. Check backend console for errors
3. Verify CORS is enabled in `backend/server.js`

### Issue 4: Database Connection Error
**Cause**: Wrong database credentials or database doesn't exist
**Solution**:
1. Check `backend/.env` file exists
2. Verify database name is `bi` (not `could_bi`)
3. Test connection: `mysql -u root -p` then `USE bi;`
4. Check if tables exist: `SHOW TABLES;`

### Issue 5: No Data Showing
**Cause**: Database is empty
**Solution**:
1. Import sample data (see database setup)
2. Check if tables have data: `SELECT COUNT(*) FROM absences;`
3. If empty, insert sample data

## Step-by-Step Debugging

### Step 1: Verify Backend
```bash
# Terminal 1
cd backend
npm start
# Should see: "🚀 Server running on http://localhost:5000"
# Should see: "✅ Database connected successfully"
```

### Step 2: Test Backend API
```bash
# In browser or new terminal
curl http://localhost:5000/health
# Should return: {"status":"OK","message":"Server is running"}

curl http://localhost:5000/api/overview
# Should return JSON data
```

### Step 3: Verify Frontend
```bash
# Terminal 2
cd front
npm start
# Should open http://localhost:3000
```

### Step 4: Check Browser
1. Open http://localhost:3000
2. Press F12 to open DevTools
3. Check Console tab for errors
4. Check Network tab - look for `/api/overview` request
   - Status should be 200 (green)
   - If red, click it to see error details

### Step 5: Verify Database
```sql
-- In phpMyAdmin SQL tab
USE bi;
SELECT COUNT(*) as class_count FROM classes;
SELECT COUNT(*) as student_count FROM students;
SELECT COUNT(*) as absence_count FROM absences;
SELECT SUM(hours) as total_hours FROM absences;
```

## Quick Fix Commands

### Reset Everything
```bash
# Stop all servers (Ctrl+C)

# Backend
cd backend
npm install
npm start

# Frontend (new terminal)
cd front
npm install
npm start
```

### Check Database
```bash
mysql -u root -p
USE bi;
SHOW TABLES;
SELECT * FROM classes LIMIT 5;
SELECT * FROM absences LIMIT 5;
```

## Still Not Working?

1. **Check all error messages** in:
   - Backend terminal
   - Frontend terminal
   - Browser console (F12)

2. **Verify file structure**:
   ```
   backend/
     - server.js
     - db.js
     - routes/index.js
     - .env (should exist)
   
   front/src/
     - App.js
     - components/
       - Overview.js
       - Layout.js
   ```

3. **Check environment variables**:
   - `backend/.env` should have database credentials
   - Database name should be `bi`

4. **Test database connection manually**:
   ```bash
   mysql -u root -p -e "USE bi; SELECT COUNT(*) FROM absences;"
   ```

## Getting Help

If still not working, provide:
1. Backend console output
2. Frontend console output
3. Browser console errors (F12)
4. Network tab showing API requests
5. Database connection status

