import React from "react";

export default function BillModal({ order, closeBill, proceedToPay }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl animate-fadeIn">
        <h2 className="text-3xl font-bold text-green-900 mb-4 text-center">Order Summary</h2>

        {order.items.map((item) => (
          <div key={item.id} className="flex justify-between mb-3">
            <span className="text-green-900 font-semibold">{item.name} x{item.quantity}</span>
            <span className="text-green-900 font-bold">Ksh {item.price * item.quantity}</span>
          </div>
        ))}

        <div className="flex justify-between font-bold text-lg text-green-900 border-t pt-3 mt-3">
          <span>Total:</span>
          <span>Ksh {order.total}</span>
        </div>

        <p className="text-center mt-4 text-green-900 font-semibold">Order sent to kitchen ✅</p>

        <div className="mt-6 flex justify-between">
          <button
            onClick={closeBill}
            className="px-6 py-3 bg-gray-300 text-black rounded-lg hover:bg-gray-400 transition"
          >
            Edit
          </button>
          <button
            onClick={proceedToPay}
            className="px-6 py-3 bg-green-900 text-white rounded-lg hover:bg-green-800 transition"
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
}