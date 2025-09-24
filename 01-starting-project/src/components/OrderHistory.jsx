import { useState, useEffect, useContext } from "react";
import Modal from "./UI/Modal";
import UserProgressContext from "../context/UserProgressContext";


export default function OrderHistory() {
  const [orderedHistory, setOrderedHistory] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const response = await fetch("http://localhost:3000/ordersHistory");
        if (!response.ok) {
          throw new Error("Failed to fetch meals");
        }
        const history = await response.json();
        setOrderedHistory(history);
      } catch (err) {
        setError(err.message || "Something went wrong");
      }
    }
    fetchHistory();
  }, []);

  const userProgressCtx = useContext(UserProgressContext);

  function handleCloseHistory() {
    userProgressCtx.hideOrderHistory();
  }

  return (
    <Modal
      className="order-history-modal"
      open={userProgressCtx.progress === "OrderHistory"}
      onClose={
        userProgressCtx.progress === "OrderHistory" ? handleCloseHistory : null
      }
    >
      {error && <p className="error-message">{error}</p>}

      <ul className="orders-list">
        {orderedHistory.map((order) => (
          <li key={order.id} className="order-card">
            <h3 className="order-id">Order ID: {order.id}</h3>
            <p className="customer-info">
              Customer: {order.customer.name}, {order.customer.email}
            </p>
            <ul className="order-items-list">
              {order.items.map((item) => (
                <li key={item.id} className="order-item">
                  <img
                    src={`http://localhost:3000/${item.image}`}
                    alt={item.name}
                    className="order-item-image"
                  />
                  <div className="order-item-details">
                    <h4 className="item-name">{item.name}</h4>
                    <p className="item-price">${item.price}</p>
                    <p className="item-description">{item.description}</p>
                    <p className="item-quantity">Quantity: {item.quantity}</p>
                  </div>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
