# Check Your Database Data

## Why "Absences by Subject" Might Be Empty

The pie chart shows nothing if:
1. **No absences have subject_id values** - Most common issue
2. **No absences exist in the database**
3. **Subjects table is empty**

## Quick Diagnostic Queries

Run these in phpMyAdmin SQL tab to check your data:

### 1. Check if absences have subject_id
```sql
USE bi;

-- Check absences with subject_id
SELECT COUNT(*) as total_absences,
       COUNT(subject_id) as absences_with_subject,
       COUNT(*) - COUNT(subject_id) as absences_without_subject
FROM absences;
```

### 2. Check absences by subject
```sql
-- See which subjects have absences
SELECT 
    sub.subject_name,
    COUNT(a.id) as absence_count,
    SUM(a.hours) as total_hours
FROM subjects sub
LEFT JOIN absences a ON sub.id = a.subject_id
GROUP BY sub.id, sub.subject_name
ORDER BY total_hours DESC;
```

### 3. Check sample absences
```sql
-- See first 10 absences and their subjects
SELECT 
    a.id,
    a.date,
    a.hours,
    s.name as student_name,
    sub.subject_name
FROM absences a
LEFT JOIN students s ON a.student_id = s.id
LEFT JOIN subjects sub ON a.subject_id = sub.id
LIMIT 10;
```

## Fix: Update Absences with Subject IDs

If your absences don't have `subject_id`, you need to update them:

### Option 1: Update Existing Absences
```sql
-- Update absences to assign subjects (example)
-- First, check what subjects you have:
SELECT id, subject_name FROM subjects;

-- Then update absences (example - adjust IDs based on your data):
UPDATE absences SET subject_id = 1 WHERE id BETWEEN 1 AND 5;  -- Math
UPDATE absences SET subject_id = 2 WHERE id BETWEEN 6 AND 10; -- Science
UPDATE absences SET subject_id = 3 WHERE id BETWEEN 11 AND 15; -- English
-- Continue for all absences...
```

### Option 2: Insert New Absences with Subjects
```sql
-- Insert absences WITH subject_id
INSERT INTO absences (student_id, subject_id, date, hours, reason) VALUES
(1, 1, '2024-01-15', 2.0, 'Illness'),  -- Math
(1, 3, '2024-01-16', 1.5, 'Illness'),  -- English
(2, 2, '2024-02-10', 3.0, 'Family emergency'),  -- Science
(3, 1, '2024-02-20', 2.5, 'Medical appointment'),  -- Math
(4, 4, '2024-03-05', 1.0, 'Personal');  -- History
```

### Option 3: Quick Fix - Assign Random Subjects
```sql
-- Get subject IDs
SELECT id FROM subjects;

-- Update all absences to have a subject (distributes randomly)
UPDATE absences a
SET a.subject_id = (
    SELECT id FROM subjects 
    ORDER BY RAND() 
    LIMIT 1
)
WHERE a.subject_id IS NULL;
```

## Verify After Fix

After updating, run this to verify:
```sql
SELECT 
    sub.subject_name,
    COUNT(a.id) as absence_count,
    SUM(a.hours) as total_hours
FROM subjects sub
INNER JOIN absences a ON sub.id = a.subject_id
GROUP BY sub.id, sub.subject_name
HAVING total_hours > 0
ORDER BY total_hours DESC;
```

You should see subjects with absence data!

