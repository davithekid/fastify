CREATE DATABASE IF NOT EXISTS biblioteca;
USE biblioteca;

CREATE TABLE users (
	id INT PRIMARY KEY auto_increment,
    name VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE books (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(50) NOT NULL,
    owner VARCHAR(255) NOT NULL,
    status ENUM("available", "unavailable", "borrowed") DEFAULT 'available',
    user_id INT,
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE borrowed_books (
	id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    book_id INT,
    status ENUM("borrowed", "return") DEFAULT "borrowed",
    CONSTRAINT fk_book FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE SET NULL,
	CONSTRAINT fk_user2 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE VIEW user_borrowed_books AS
SELECT 
    u.id AS user_id,
    u.name AS user_name,
    COUNT(bb.book_id) AS total_borrowed_books
FROM users u
LEFT JOIN borrowed_books bb ON u.id = bb.user_id
GROUP BY u.id, u.name;
							