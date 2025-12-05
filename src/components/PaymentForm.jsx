import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PaymentForm({ amount, phone, setPhone, handlePayment, loading, setLoading }) {
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState("info");

  const showPopup = (msg, type = "info") => {
    setToastMessage(msg);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const sendPayment = async () => {
    if (!phone) return showPopup("⚠️ Fill your phone!", "error");
    if (!amount || amount <= 0) return showPopup("⚠️ Invalid amount!", "error");

    try {
      setLoading(true);
      showPopup(`💳 Sending STK Push for ${amount} sh...`, "info");
      await handlePayment(phone);
    } catch (err) {
      console.error(err);
      showPopup("❌ Payment failed to initiate", "error");
      setLoading(false);
    }
  };

  const toastColors = {
    info: "bg-green-400 text-white",
    success: "bg-green-500 text-white",
    error: "bg-red-500 text-white",
  };

  return (
    <>
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className={`fixed top-5 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-full shadow-lg z-50 ${toastColors[toastType]}`}
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white p-8 rounded-xl w-full max-w-md shadow-lg space-y-6">
        <h1 className="text-2xl font-semibold text-center text-black">Make Payment</h1>

        <div className="flex">
          <span className="inline-flex items-center px-3 rounded-l-lg bg-gray-200 text-black select-none">
            +254
          </span>
          <input
            type="text"
            placeholder="7XXXXXXXX"
            className="w-full p-3 rounded-r-lg bg-gray-100 text-black focus:ring-2 ring-green-500 outline-none"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/, ""))}
          />
        </div>

        <button
          onClick={sendPayment}
          disabled={loading}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50 transition-colors"
        >
          {loading ? "Waiting for Payment..." : `Pay ${amount} sh`}
        </button>
      </div>
    </>
  );
}