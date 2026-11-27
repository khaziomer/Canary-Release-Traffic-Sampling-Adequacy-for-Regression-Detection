import React from "react";
import "../styles/myorders.css";

function MyOrders() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div className="my-orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <p className="no-orders">You haven't placed any orders yet.</p>
      ) : (
        <div className="orders-container">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <h3>Order #{order.id}</h3>
                <span>{order.status}</span>
              </div>

              <p>
                <strong>Date:</strong> {order.date}
              </p>

              <div className="order-products">
                {order.items.map((item, index) => (
                  <div className="order-item" key={index}>
                    <img src={item.image} alt={item.name} />

                    <div>
                      <h4>{item.name}</h4>
                      <p>Quantity: {item.quantity}</p>
                      <p>₹{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <p>
                  <strong>Payment:</strong> {order.paymentMethod}
                </p>

                <p>
                  <strong>Total:</strong> ₹{order.total}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;