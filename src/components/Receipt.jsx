import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Receipt({ order, resetOrder, retryPayment }) {
  return (
    <div className="p-6 border rounded-xl shadow space-y-4 max-w-md mx-auto bg-white">
      <AnimatePresence>
        {/* Payment Success */}
        {order.status === "PAID" && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center text-green-600 font-bold text-xl"
          >
            ✅ Payment Successful!
          </motion.div>
        )}

        {/* Payment Failed */}
        {order.status === "FAILED" && (
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center text-red-600 font-bold text-xl space-y-2"
          >
            ❌ Payment Failed, kindly retry
            <button
              onClick={retryPayment}
              className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              Retry
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Receipt Details */}
      {order.status === "PAID" && (
        <>
          <h2 className="text-xl font-semibold text-center">Receipt</h2>
          {order.items.map((item, idx) => (
            <div key={idx} className="flex justify-between">
              <span>{item.name}</span>
              <span>Ksh {item.price}</span>
            </div>
          ))}
          <div className="flex justify-between font-semibold text-lg border-t pt-2">
            <span>Total:</span>
            <span>Ksh {order.total}</span>
          </div>
          <button
            onClick={resetOrder}
            className="w-full bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 mt-4"
          >
            Done
          </button>
        </>
      )}
    </div>
  );
}