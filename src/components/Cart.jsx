import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../components/CartContext";

function Cart() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="p-6">

      <button onClick={() => navigate(-1)}>← Back</button>

      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="border p-4 mb-3 flex gap-4">
            <img src={item.image} className="h-16" />
            <div>
              <h3>{item.title}</h3>
              <p>₹ {item.price}</p>
            </div>
          </div>
        ))
      )}

    </div>
  );
}
export default Cart;