// src/components/Cart.jsx
import React from "react";

export default function Cart({ cart, removeFromCart, total, proceedToPay, updateQuantity }) {
  return (
    <div className="p-6 border rounded-lg shadow space-y-4 bg-white">
      <h2 className="text-2xl font-bold text-green-900">Your Orders</h2>

      {cart.map((item) => (
        <div key={item.id} className="flex justify-between items-center space-x-2">
          <div>
            <span className="text-green-900 font-semibold">{item.name}</span>
            <div className="flex items-center mt-1 space-x-2">
              <button
                className="px-2 py-1 bg-green-200 rounded text-green-900 font-bold hover:bg-green-300 transition transform active:scale-90"
                onClick={() => updateQuantity(item.id, -1)}
              >
                -
              </button>
              <span className="text-green-900 font-bold animate-bounce">{item.quantity}</span>
              <button
                className="px-2 py-1 bg-green-200 rounded text-green-900 font-bold hover:bg-green-300 transition transform active:scale-90"
                onClick={() => updateQuantity(item.id, 1)}
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-green-900 font-bold">Ksh {item.price * item.quantity}</span>
            <button
              className="text-red-600 font-bold hover:text-red-800"
              onClick={() => removeFromCart(item.id)}
            >
              x
            </button>
          </div>
        </div>
      ))}

      <hr className="border-gray-300" />

      <div className="flex justify-between font-bold text-lg text-green-900">
        <span>Total:</span>
        <span>Ksh {total}</span>
      </div>

      <button
        onClick={proceedToPay}
        className="w-full bg-green-800 text-white py-3 rounded-lg font-semibold hover:bg-green-900 transition-colors mt-4"
      >
        Proceed to Payment
      </button>
    </div>
  );
}