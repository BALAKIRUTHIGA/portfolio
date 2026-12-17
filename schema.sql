-- Local MySQL: run this whole file.
-- Cloud MySQL: delete the next two lines and select your database first.
CREATE DATABASE IF NOT EXISTS portfolio CHARACTER SET utf8mb4;
USE portfolio;

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  tech VARCHAR(255) NOT NULL,
  github_url VARCHAR(255) NULL,
  live_url VARCHAR(255) NULL,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category VARCHAR(60) NOT NULL,
  items VARCHAR(255) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

TRUNCATE TABLE projects;
TRUNCATE table skills;

-- EDIT THESE: add your real tech, GitHub and live links.
INSERT INTO projects (title, description, tech, github_url, live_url, sort_order) VALUES
('Smart Attendance System', 'Records student attendance using geofencing and face recognition, so attendance can only be marked from the right place by the right person.', 'Face recognition, Geofencing', NULL, NULL, 1),
('Hostel Pass', 'A digital system for students to apply for outpasses online. It simplifies pass approval, verification and management through a user-friendly interface.', 'Web app, MySQL', NULL, NULL, 2),
('SORTWISE Visualizer', 'An interactive visualizer that teaches sorting algorithms in both English and Tamil.', 'JavaScript, HTML, CSS', NULL, NULL, 3),
('ACGCET Campus Care', 'Complaint management with tracking, resolution and feedback. Covers Campus Care, Hostel Care, Lost and Found, Office Care and Women Care.', 'Web app, MySQL', NULL, NULL, 4);

INSERT INTO skills (category, items, sort_order) VALUES
('Programming', 'C, C++, JavaScript', 1),
('Frontend', 'HTML, CSS, React', 2),
('Backend', 'Node.js, Express', 3),
('Database', 'MySQL', 4);
