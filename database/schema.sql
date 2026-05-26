CREATE TABLE incidents (
    id INT PRIMARY KEY AUTO_INCREMENT,
    type VARCHAR(100),
    severity VARCHAR(50),
    location VARCHAR(255),
    description TEXT
);