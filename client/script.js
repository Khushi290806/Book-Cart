const API_BASE_URL = "http://localhost:5000";

document.getElementById("search").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();

  document.querySelectorAll("#books div").forEach(div => {
    div.style.display = div.innerText.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
});

fetch(`${API_BASE_URL}/books`)
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("books");

    data.forEach(book => {
      const div = document.createElement("div");
      div.innerHTML = `
        <h3>${book.title}</h3>
        <p>${book.author_name}</p>
        <p>Rs. ${book.price}</p>
        <button onclick="addToCart(${book.book_id}, ${book.price})">Add</button>
      `;
      container.appendChild(div);
    });
  })
  .catch(err => {
    console.error("Error fetching books:", err);
    alert("Failed to load books");
  });

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id, price) {
  const cart = getCart();
  const existing = cart.find(item => item.book_id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ book_id: id, quantity: 1, price });
  }

  saveCart(cart);
  alert("Item added to cart");
}

function calculateTotal(cart) {
  return cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);
}

function placeOrder() {
  const cart = getCart();

  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  const total = calculateTotal(cart);

  fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ items: cart, total }),
  })
    .then(res => res.text())
    .then(msg => {
      alert(msg);
      localStorage.removeItem("cart");
    })
    .catch(err => {
      console.error("Order error:", err);
      alert("Failed to place order");
    });
}
