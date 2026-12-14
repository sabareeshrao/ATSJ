CREATE TABLE projects (id VARCHAR(30) PRIMARY KEY, name VARCHAR(100) NOT NULL, status VARCHAR(20) NOT NULL);
INSERT INTO projects VALUES ('SUR-101', 'Hyderabad Survey', 'READY');
SELECT id, name, status FROM projects WHERE id = 'SUR-101';
