const API_URL = "http://localhost:5000";

export const initiatePayment = async (phone, amount, orderId) => {
  const res = await fetch(`${API_URL}/api/create-order`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, amount, orderId }),
  });

  if (!res.ok) throw new Error("Failed to initiate STK push");
  return await res.json();
};