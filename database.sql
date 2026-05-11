CREATE DATABASE bookstore;
USE bookstore;

CREATE TABLE authors (
    author_id INT PRIMARY KEY AUTO_INCREMENT,
    author_name VARCHAR(100)
);

CREATE TABLE categories (
    category_id INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(50)
);

CREATE TABLE books (
    book_id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(150),
    price DECIMAL(10,2),
    stock INT,
    author_id INT,
    category_id INT,
    FOREIGN KEY (author_id) REFERENCES authors(author_id),
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

CREATE TABLE orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    order_date DATE,
    total_amount DECIMAL(10,2)
);

CREATE TABLE order_items (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    book_id INT,
    quantity INT,
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (book_id) REFERENCES books(book_id)
);

-- Sample Data
INSERT INTO authors (author_name) VALUES ('Chetan Bhagat'), ('J.K. Rowling');
INSERT INTO categories (category_name) VALUES ('Fiction'), ('Fantasy');

INSERT INTO books (title, price, stock, author_id, category_id)
VALUES 
('Half Girlfriend', 200, 10, 1, 1),
('Harry Potter', 500, 5, 2, 2);