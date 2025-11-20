-- Student Absence Monitoring Database Schema

-- Server: MariaDB 10.4.32



-- Table: classes
CREATE TABLE IF NOT EXISTS `classes` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `class_name` VARCHAR(50) NOT NULL,
  `grade_level` VARCHAR(20) DEFAULT NULL,
  `academic_year` VARCHAR(20) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_class` (`class_name`, `academic_year`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: subjects
CREATE TABLE IF NOT EXISTS `subjects` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `subject_name` VARCHAR(100) NOT NULL,
  `subject_code` VARCHAR(20) DEFAULT NULL,
  `icon` VARCHAR(50) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_subject` (`subject_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: students
CREATE TABLE IF NOT EXISTS `students` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) DEFAULT NULL,
  `student_id` VARCHAR(50) DEFAULT NULL,
  `class_id` INT(11) NOT NULL,
  `date_of_birth` DATE DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_student_class` (`class_id`),
  CONSTRAINT `fk_student_class` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table: absences
CREATE TABLE IF NOT EXISTS `absences` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `student_id` INT(11) NOT NULL,
  `subject_id` INT(11) NOT NULL,
  `date` DATE NOT NULL,
  `hours` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `reason` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_absence_student` (`student_id`),
  KEY `fk_absence_subject` (`subject_id`),
  KEY `idx_date` (`date`),
  CONSTRAINT `fk_absence_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_absence_subject` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Sample Data

-- Insert Classes
INSERT INTO `classes` (`class_name`, `grade_level`, `academic_year`) VALUES
('Class 9A', 'Grade 9', '2024-2025'),
('Class 9B', 'Grade 9', '2024-2025'),
('Class 10A', 'Grade 10', '2024-2025'),
('Class 10B', 'Grade 10', '2024-2025'),
('Class 11A', 'Grade 11', '2024-2025'),
('Class 11B', 'Grade 11', '2024-2025');

-- Insert Subjects
INSERT INTO `subjects` (`subject_name`, `subject_code`, `icon`) VALUES
('Mathematics', 'MATH', '📐'),
('Science', 'SCI', '🔬'),
('English', 'ENG', '📚'),
('History', 'HIS', '📜'),
('Geography', 'GEO', '🌍'),
('Physical Education', 'PE', '⚽'),
('Art', 'ART', '🎨'),
('Computer Science', 'CS', '💻');

-- Insert Students
INSERT INTO `students` (`name`, `email`, `student_id`, `class_id`, `date_of_birth`) VALUES
('John Smith', 'john.smith@school.edu', 'STU001', 1, '2008-05-15'),
('Emma Johnson', 'emma.johnson@school.edu', 'STU002', 1, '2008-07-22'),
('Michael Brown', 'michael.brown@school.edu', 'STU003', 1, '2008-03-10'),
('Sarah Davis', 'sarah.davis@school.edu', 'STU004', 2, '2008-09-05'),
('David Wilson', 'david.wilson@school.edu', 'STU005', 2, '2008-11-18'),
('Lisa Anderson', 'lisa.anderson@school.edu', 'STU006', 2, '2008-01-25'),
('James Taylor', 'james.taylor@school.edu', 'STU007', 3, '2007-06-12'),
('Emily Martinez', 'emily.martinez@school.edu', 'STU008', 3, '2007-08-30'),
('Robert Lee', 'robert.lee@school.edu', 'STU009', 3, '2007-04-14'),
('Jennifer White', 'jennifer.white@school.edu', 'STU010', 4, '2007-10-08');

-- Insert Absences (Sample data for the last 6 months)
INSERT INTO `absences` (`student_id`, `subject_id`, `date`, `hours`, `reason`) VALUES
-- January 2024
(1, 1, '2024-01-15', 2.0, 'Illness'),
(1, 3, '2024-01-16', 1.5, 'Illness'),
(2, 2, '2024-01-20', 3.0, 'Family emergency'),
(3, 1, '2024-01-22', 2.5, 'Medical appointment'),
(4, 4, '2024-01-25', 1.0, 'Personal'),
-- February 2024
(1, 1, '2024-02-05', 2.0, 'Illness'),
(2, 3, '2024-02-10', 1.5, 'Illness'),
(5, 2, '2024-02-14', 2.0, 'Medical appointment'),
(6, 1, '2024-02-18', 3.0, 'Family emergency'),
(3, 5, '2024-02-20', 1.5, 'Personal'),
-- March 2024
(1, 1, '2024-03-08', 2.5, 'Illness'),
(1, 2, '2024-03-09', 2.0, 'Illness'),
(7, 1, '2024-03-12', 2.0, 'Medical appointment'),
(8, 3, '2024-03-15', 1.5, 'Illness'),
(2, 1, '2024-03-20', 3.0, 'Family emergency'),
(9, 2, '2024-03-22', 2.5, 'Personal'),
-- April 2024
(1, 1, '2024-04-02', 2.0, 'Illness'),
(3, 1, '2024-04-05', 2.5, 'Medical appointment'),
(4, 2, '2024-04-10', 1.5, 'Illness'),
(5, 3, '2024-04-12', 2.0, 'Personal'),
(10, 1, '2024-04-18', 3.0, 'Family emergency'),
-- May 2024
(1, 1, '2024-05-06', 2.5, 'Illness'),
(1, 2, '2024-05-07', 2.0, 'Illness'),
(2, 1, '2024-05-10', 2.0, 'Medical appointment'),
(6, 2, '2024-05-15', 1.5, 'Illness'),
(7, 3, '2024-05-20', 2.5, 'Personal'),
(8, 1, '2024-05-22', 2.0, 'Family emergency'),
-- June 2024
(1, 1, '2024-06-03', 3.0, 'Illness'),
(3, 1, '2024-06-05', 2.5, 'Medical appointment'),
(4, 3, '2024-06-10', 1.5, 'Illness'),
(5, 2, '2024-06-12', 2.0, 'Personal'),
(9, 1, '2024-06-18', 2.0, 'Family emergency'),
(10, 2, '2024-06-20', 2.5, 'Illness');

