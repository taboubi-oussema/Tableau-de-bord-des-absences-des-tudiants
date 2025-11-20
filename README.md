# Student Absence Monitoring Dashboard

A comprehensive web application for monitoring and analyzing student absences in schools. Built with React frontend and Express.js backend, connected to MySQL/MariaDB database.

## Features

### 📊 Overview Dashboard
- **KPIs**: Total absence hours, students with absences, average absence per student
- **Top 3 Most Affected Classes**: Quick identification of problematic classes
- **Visualizations**: 
  - Bar chart showing absences by class
  - Pie chart showing absences by subject

### 📅 Monthly Trends
- **Line Chart**: Monthly absence hours trend over time
- **Bar Chart**: Monthly absences broken down by class
- **Heatmap**: Visual representation of absences by subject and month

### ⚠️ Risk Detection
- **Risk Classes**: Identify classes above configurable threshold
- **At-Risk Students**: List of students exceeding absence thresholds
- **Color-coded Indicators**: Green (low risk) → Yellow (medium risk) → Red (high risk)
- **Customizable Thresholds**: Adjust risk detection parameters

## Technology Stack

### Frontend
- React 19.2.0
- React Router DOM 6.21.1
- Recharts 2.10.3 (for data visualization)
- Axios 1.6.2 (for API calls)

### Backend
- Node.js
- Express.js 4.18.2
- MySQL2 3.6.5 (MariaDB compatible)
- CORS 2.8.5

### Database
- MariaDB 10.4.32
- Database name: `could_bi`

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL/MariaDB server running on localhost
- phpMyAdmin (optional, for database management)

### 1. Database Setup

1. Open phpMyAdmin or MySQL command line
2. Import the database schema:
   ```sql
   -- Run the SQL file: database/schema.sql
   ```
   Or execute it via command line:
   ```bash
   mysql -u root -p < database/schema.sql
   ```

3. Verify the database `could_bi` is created with tables:
   - `classes`
   - `subjects`
   - `students`
   - `absences`

### 2. Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your database credentials:
   ```env
   DB_HOST=127.0.0.1
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=could_bi
   DB_PORT=3306
   PORT=5000
   ```

5. Start the backend server:
   ```bash
   npm start
   # Or for development with auto-reload:
   npm run dev
   ```

   The server will run on `http://localhost:5000`

### 3. Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd front
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file (optional, if backend is on different port):
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm start
   ```

   The application will open at `http://localhost:3000`

## Project Structure

```
.
├── backend/
│   ├── db.js              # Database connection pool
│   ├── server.js          # Express server setup
│   ├── routes/
│   │   └── index.js       # API routes
│   ├── package.json
│   └── .env              # Environment variables
├── front/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.js          # Main layout with navigation
│   │   │   ├── Layout.css
│   │   │   ├── Overview.js        # Overview dashboard page
│   │   │   ├── MonthlyTrends.js   # Monthly trends page
│   │   │   ├── RiskDetection.js   # Risk detection page
│   │   │   └── Dashboard.css      # Dashboard styles
│   │   ├── services/
│   │   │   └── api.js             # API service functions
│   │   ├── config.js              # Configuration
│   │   ├── App.js                 # Main app component
│   │   └── index.js               # Entry point
│   └── package.json
├── database/
│   └── schema.sql        # Database schema and sample data
└── README.md
```

## API Endpoints

### Overview
- `GET /api/overview` - Get overview KPIs and top classes
- `GET /api/absences-by-class` - Get absences grouped by class
- `GET /api/absences-by-subject` - Get absences grouped by subject

### Monthly Trends
- `GET /api/monthly-trends` - Get monthly absence trends
- `GET /api/monthly-by-class` - Get monthly absences by class
- `GET /api/heatmap` - Get heatmap data (subject & month)

### Risk Detection
- `GET /api/risk-classes?threshold=50` - Get classes above threshold
- `GET /api/risk-students?threshold=20` - Get students above threshold

### Data Management
- `GET /api/classes` - Get all classes
- `GET /api/subjects` - Get all subjects
- `GET /api/students` - Get all students
- `POST /api/absences` - Add new absence record

## Database Schema

### Tables

**classes**
- `id` (Primary Key)
- `class_name`
- `grade_level`
- `academic_year`

**subjects**
- `id` (Primary Key)
- `subject_name`
- `subject_code`
- `icon`

**students**
- `id` (Primary Key)
- `name`
- `email`
- `student_id`
- `class_id` (Foreign Key → classes.id)
- `date_of_birth`

**absences**
- `id` (Primary Key)
- `student_id` (Foreign Key → students.id)
- `subject_id` (Foreign Key → subjects.id)
- `date`
- `hours`
- `reason`

## Usage Guide

### For School Administrators

1. **Monitor Overall Absence Trends**
   - Navigate to "Overview" page
   - Review KPIs to understand overall absence situation
   - Check top 3 most affected classes

2. **Analyze Monthly Patterns**
   - Go to "Monthly Trends" page
   - Identify months with high absence rates
   - Use heatmap to see which subjects are most affected

3. **Identify At-Risk Students and Classes**
   - Visit "Risk Detection" page
   - Adjust thresholds based on school policies
   - Review risk classes and students
   - Take appropriate intervention actions

### Adding New Absences

Use the API endpoint to add new absence records:
```javascript
POST /api/absences
{
  "student_id": 1,
  "subject_id": 1,
  "date": "2024-01-15",
  "hours": 2.0,
  "reason": "Illness"
}
```

## Customization

### Changing Risk Thresholds
- Default class threshold: 50 hours
- Default student threshold: 20 hours
- Adjust via the threshold controls on the Risk Detection page

### Adding New Subjects
Insert into `subjects` table:
```sql
INSERT INTO subjects (subject_name, subject_code, icon) 
VALUES ('Physics', 'PHY', '⚛️');
```

### Styling
- Modify `Dashboard.css` for dashboard styling
- Modify `Layout.css` for navigation and layout
- Colors can be customized in component files

## Troubleshooting

### Database Connection Issues
- Verify MariaDB is running: `mysql -u root -p`
- Check `.env` file has correct credentials
- Ensure database `could_bi` exists

### API Errors
- Check backend server is running on port 5000
- Verify CORS is enabled in backend
- Check browser console for detailed error messages

### Frontend Not Loading
- Ensure all dependencies are installed: `npm install`
- Check React app is running on port 3000
- Verify API URL in `config.js` matches backend URL

## Development

### Running in Development Mode

**Backend:**
```bash
cd backend
npm run dev  # Uses nodemon for auto-reload
```

**Frontend:**
```bash
cd front
npm start  # React development server with hot reload
```

## License

This project is created for educational purposes.

## Support

For issues or questions, please check:
1. Database connection settings
2. API endpoint URLs
3. Browser console for errors
4. Backend server logs

---

**Built with ❤️ for School Management**

