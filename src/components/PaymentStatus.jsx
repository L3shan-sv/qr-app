import React, { useState } from "react";
import { checkPaymentStatus } from "../api";

export default function StatusChecker({ checkoutId }) {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkStatus = async () => {
    setLoading(true);

    try {
      const data = await checkPaymentStatus(checkoutId);
      setStatus(data);
    } catch (err) {
      console.log(err);
      alert("Failed to check status");
    }

    setLoading(false);
  };

  return (
    <div className="bg-gray-800 p-8 mt-6 rounded-xl w-full max-w-md shadow-lg space-y-6">
      <h1 className="text-xl font-semibold text-center">Payment Status</h1>

      <p className="text-gray-300 text-center">CheckoutRequestID:</p>
      <p className="text-center font-bold">{checkoutId}</p>

      <button
        onClick={checkStatus}
        disabled={loading}
        className="w-full bg-blue-600 py-3 rounded-lg font-semibold disabled:opacity-50"
      >
        {loading ? "Checking..." : "Check Payment Status"}
      </button>

      {status && (
        <div className="text-center pt-4">
          <p>Status: <span className="font-bold">{status.status}</span></p>
          <p>Amount: {status.amount}</p>
          <p>Phone: {status.phone}</p>
          <p>Receipt: {status.receipt}</p>
        </div>
      )}
    </div>
  );
}