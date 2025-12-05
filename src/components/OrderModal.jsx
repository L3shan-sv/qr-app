import React from "react";
import { motion } from "framer-motion";

export default function OrderModal({ cart, updateQuantity, removeFromCart, total, closeModal, sendToKitchen }) {
  return (
    <>
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
        onClick={closeModal}
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-6 z-50 w-96"
      >
        <h2 className="text-2xl font-bold mb-4">Your Orders</h2>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between items-center mb-2">
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm">Ksh {item.price} x {item.quantity}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="bg-green-800 text-white px-2 rounded"
                onClick={() => updateQuantity(item.id, 1)}
              >
                +
              </button>
              <button
                className="bg-green-800 text-white px-2 rounded"
                onClick={() => updateQuantity(item.id, -1)}
              >
                -
              </button>
              <button
                className="text-red-600 font-bold"
                onClick={() => removeFromCart(item.id)}
              >
                ✕
              </button>
            </div>
          </div>
        ))}

        <div className="font-bold text-lg mt-4 flex justify-between">
          <span>Total:</span>
          <span>Ksh {total}</span>
        </div>

        <div className="mt-6 flex justify-between gap-2">
          <button
            onClick={closeModal}
            className="flex-1 bg-gray-400 text-white py-2 rounded hover:bg-gray-500"
          >
            Edit
          </button>
          <button
            onClick={sendToKitchen}
            className="flex-1 bg-green-900 text-white py-2 rounded hover:bg-green-950"
          >
            Send to Kitchen
          </button>
        </div>
      </motion.div>
    </>
  );
}