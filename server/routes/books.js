const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all books
router.get("/", (req, res) => {
  const sql = `
    SELECT b.*, a.author_name, c.category_name
    FROM books b
    JOIN authors a ON b.author_id = a.author_id
    JOIN categories c ON b.category_id = c.category_id
  `;
  db.query(sql, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

module.exports = router;
