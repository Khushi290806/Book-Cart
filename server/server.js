const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const booksRoute = require("./routes/books");
const ordersRoute = require("./routes/orders");

app.use("/books", booksRoute);
app.use("/orders", ordersRoute);

app.get("/", (req, res) => {
  res.send("Online Book Store API is running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
