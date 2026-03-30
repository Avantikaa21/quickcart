import React, { useState } from "react";
import products from "./data";

function App() {
  const [cart, setCart] = useState([]);

  // Total price calculation
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>QuickCart</h1>

      {/* PRODUCT LIST */}
      <h2>Products</h2>

      {products.map((item) => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>

          <button
            onClick={() => {
              const existing = cart.find((p) => p.id === item.id);

              if (existing) {
                const updated = cart.map((p) =>
                  p.id === item.id
                    ? { ...p, quantity: p.quantity + 1 }
                    : p
                );
                setCart(updated);
              } else {
                setCart([...cart, { ...item, quantity: 1 }]);
              }
            }}
          >
            Add to Cart
          </button>
        </div>
      ))}

      {/* CART */}
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} style={{ marginBottom: "10px" }}>
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>

            <button
              onClick={() => {
                const updated = cart.map((p) =>
                  p.id === item.id
                    ? { ...p, quantity: p.quantity + 1 }
                    : p
                );
                setCart(updated);
              }}
            >
              +
            </button>

            <span style={{ margin: "0 10px" }}>{item.quantity}</span>

            <button
              onClick={() => {
                const updated = cart
                  .map((p) =>
                    p.id === item.id
                      ? { ...p, quantity: p.quantity - 1 }
                      : p
                  )
                  .filter((p) => p.quantity > 0);

                setCart(updated);
              }}
            >
              -
            </button>

            <button
              style={{ marginLeft: "10px" }}
              onClick={() => {
                const updated = cart.filter((p) => p.id !== item.id);
                setCart(updated);
              }}
            >
              Remove
            </button>
          </div>
        ))
      )}

      {/* TOTAL */}
      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default App;

<h1>QuickCart 🛒</h1>