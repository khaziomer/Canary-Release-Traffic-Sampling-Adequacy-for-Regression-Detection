import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "../styles/payment.css";

function PaymentOptions() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const handlePayment = (method) => {

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const total = cart.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0
    );

    const oldOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
      id: "EC" + Date.now(),
      date: new Date().toLocaleString(),
      items: [...cart],
      total: total,
      paymentMethod: method,
      status: "Order Placed"
    };

    const updatedOrders = [...oldOrders, newOrder];

    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );

    console.log("ORDER SAVED:", newOrder);
    console.log("ALL ORDERS:", updatedOrders);

    clearCart();

    alert(`Payment method selected: ${method}`);

    navigate("/order-success");
  };

  return (
    <div className="payment-container">
      <h2 className="payment-heading">
        Select Payment Method
      </h2>

      <div className="payment-buttons">

        <button
          onClick={() => handlePayment("UPI")}
          className="payment-btn"
        >
          Pay with UPI
        </button>

        <button
          onClick={() => handlePayment("Card")}
          className="payment-btn"
        >
          Pay with Card
        </button>

        <button
          onClick={() => handlePayment("COD")}
          className="payment-btn"
        >
          Cash on Delivery
        </button>

      </div>
    </div>
  );
}

export default PaymentOptions;