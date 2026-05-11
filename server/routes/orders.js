const express = require("express");
const router = express.Router();
const db = require("../config/db");
const PDFDocument = require("pdfkit");

// Place a new order.
router.post("/", (req, res) => {
  const { items, total } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).send("Cart is empty");
  }

  db.beginTransaction(err => {
    if (err) return res.status(500).send("Transaction error");

    db.query(
      "INSERT INTO orders (order_date, total_amount) VALUES (CURDATE(), ?)",
      [total],
      (err, result) => {
        if (err) {
          return db.rollback(() => res.status(500).send("Order insert failed"));
        }

        const orderId = result.insertId;

        const itemPromises = items.map(item => {
          return new Promise((resolve, reject) => {
            db.query(
              "INSERT INTO order_items (order_id, book_id, quantity) VALUES (?, ?, ?)",
              [orderId, item.book_id, item.quantity],
              err => {
                if (err) reject(err);
                else resolve();
              }
            );
          });
        });

        Promise.all(itemPromises)
          .then(() => {
            db.commit(err => {
              if (err) {
                return db.rollback(() => res.status(500).send("Commit failed"));
              }

              res.send("Order placed successfully");
            });
          })
          .catch(() => {
            db.rollback(() => {
              res.status(500).send("Transaction failed, rolled back");
            });
          });
      }
    );
  });
});

// Get all orders with their items.
router.get("/", (req, res) => {
  const sql = `
    SELECT
      o.order_id,
      o.order_date,
      o.total_amount,
      b.title,
      oi.quantity,
      b.price
    FROM orders o
    JOIN order_items oi ON o.order_id = oi.order_id
    JOIN books b ON oi.book_id = b.book_id
    ORDER BY o.order_id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).send("Database error");
    res.json(result);
  });
});

// Download an invoice PDF for one order.
router.get("/invoice/:id", (req, res) => {
  const orderId = req.params.id;

  const sql = `
    SELECT
      o.order_id,
      o.order_date,
      o.total_amount,
      b.title,
      oi.quantity,
      b.price
    FROM orders o
    JOIN order_items oi ON o.order_id = oi.order_id
    JOIN books b ON oi.book_id = b.book_id
    WHERE o.order_id = ?
  `;

  db.query(sql, [orderId], (err, result) => {
    if (err) return res.status(500).send("Database error");
    if (result.length === 0) return res.status(404).send("Order not found");

    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=invoice_${orderId}.pdf`
    );

    doc.pipe(res);

    doc.fontSize(20).text("Online Book Store", { align: "center" });
    doc.moveDown();
    doc.fontSize(16).text("Invoice", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Order ID: ${orderId}`);
    doc.text(`Date: ${result[0].order_date}`);
    doc.moveDown();

    doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();
    doc.moveDown();

    result.forEach(item => {
      doc.text(`${item.title} x ${item.quantity} = Rs. ${item.price * item.quantity}`);
    });

    doc.moveDown();
    doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();
    doc.moveDown();

    doc.fontSize(14).text(`Total: Rs. ${result[0].total_amount}`, {
      align: "right",
    });

    doc.end();
  });
});

module.exports = router;
