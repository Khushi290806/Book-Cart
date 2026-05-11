# Online Book Store

A simple full-stack Book Cart project built with HTML, CSS, JavaScript, Node.js, Express.js, and MySQL. Users can browse books, add books to a cart, place orders, view order history, and download invoices as PDFs.

## Features

- Browse books from a MySQL database
- Search books on the frontend
- Add books to a browser-based cart
- Place orders through an Express API
- Store orders and order items in MySQL
- View order history
- Download order invoices as PDF files

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MySQL
- Other packages: mysql2, cors, dotenv, pdfkit

## Project Structure

```text
OnlineBookStore/
├── client/
│   ├── cart.html
│   ├── index.html
│   ├── orders.html
│   ├── orders.js
│   ├── script.js
│   └── style.css
├── server/
│   ├── config/
│   │   └── db.js
│   ├── routes/
│   │   ├── books.js
│   │   └── orders.js
│   ├── .env.example
│   ├── db.js
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
├── .gitignore
├── database.sql
├── package.json
└── README.md
```

## Setup Instructions

### 1. Clone the project

```bash
git clone https://github.com/YOUR_USERNAME/online-book-store.git
cd online-book-store
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder:

```bash
cp .env.example .env
```

Update the values based on your local MySQL setup:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=bookstore
```

### 4. Create the database

Import `database.sql` into MySQL:

```bash
mysql -u root -p < ../database.sql
```

If you are using phpMyAdmin, create/import the database by opening phpMyAdmin and importing `database.sql`.

### 5. Start the backend

From the `server` folder:

```bash
npm start
```

The API will run at:

```text
http://localhost:5000
```

### 6. Open the frontend

Open `client/index.html` in your browser.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | API health message |
| GET | `/books` | Get all books |
| POST | `/orders` | Place a new order |
| GET | `/orders` | Get order history |
| GET | `/orders/invoice/:id` | Download invoice PDF |

## GitHub Upload Commands

Run these commands from the project root:

```bash
git init
git add .
git commit -m "Prepare online book store project for portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/online-book-store.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Deployment Suggestions

- Frontend: Deploy the `client` folder using Netlify, Vercel, or GitHub Pages.
- Backend: Deploy the `server` folder using Render, Railway, or Cyclic.
- Database: Use a hosted MySQL database such as Railway MySQL, PlanetScale, Aiven, or a cloud MySQL instance.

When deploying, add the same environment variables from `server/.env.example` to your backend hosting provider.
