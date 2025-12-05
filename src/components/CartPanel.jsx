// src/components/CartPanel.jsx
import React from "react";

export default function CartPanel({
  isOpen,
  cart,
  removeFromCart,
  total,
  proceedToPay,
  closeCart,
}) {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl p-6 transform transition-transform duration-300 z-50 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <button
        className="text-green-900 font-bold mb-4"
        onClick={closeCart}
      >
        Close ✖
      </button>

      <h2 className="text-2xl font-bold text-green-900">Your Cart</h2>

      <div className="mt-4 space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b pb-2"
          >
            <span className="text-black">{item.name}</span>
            <div className="flex items-center gap-3">
              <span className="text-black font-bold">Ksh {item.price}</span>
              <button
                className="text-red-600 font-bold"
                onClick={() => removeFromCart(item.id)}
              >
                X
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 font-bold text-lg text-black flex justify-between">
        <span>Total:</span>
        <span>Ksh {total}</span>
      </div>

      <button
        onClick={proceedToPay}
        className="w-full bg-green-900 text-white py-3 rounded-lg mt-4 font-semibold hover:bg-green-950 transition"
      >
        Proceed to Payment
      </button>
    </div>
  );
}