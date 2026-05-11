const API_BASE_URL = "http://localhost:5000";

fetch(`${API_BASE_URL}/orders`)
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("orders");
    const ordersMap = {};

    data.forEach(item => {
      if (!ordersMap[item.order_id]) {
        ordersMap[item.order_id] = {
          date: item.order_date,
          total: item.total_amount,
          items: [],
        };
      }

      ordersMap[item.order_id].items.push({
        title: item.title,
        quantity: item.quantity,
        price: item.price,
      });
    });

    for (const orderId in ordersMap) {
      const order = ordersMap[orderId];
      const div = document.createElement("div");

      let html = `<h3>Order #${orderId} (${order.date})</h3>`;

      order.items.forEach(item => {
        html += `<p>${item.title} x ${item.quantity} = Rs. ${item.price * item.quantity}</p>`;
      });

      html += `<strong>Total: Rs. ${order.total}</strong><br>`;
      html += `
        <button onclick="downloadInvoice(${orderId})">
          Download Invoice
        </button>
        <hr>
      `;

      div.innerHTML = html;
      container.appendChild(div);
    }
  })
  .catch(err => {
    console.error(err);
    alert("Failed to load orders");
  });

function downloadInvoice(orderId) {
  window.open(`${API_BASE_URL}/orders/invoice/${orderId}`, "_blank");
}
