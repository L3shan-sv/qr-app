import React, { useState } from "react";
import io from "socket.io-client";
import ProductList from "./components/ProductList";
import OrderModal from "./components/OrderModal";
import BillModal from "./components/BillModal";
import PaymentForm from "./components/PaymentForm";
import Receipt from "./components/Receipt";
import { initiatePayment } from "./api";

const socket = io("http://localhost:5000");

export default function App() {
  const productsData = [
    { id: 1, name: "QR Sticker Pack", price: 1 },
    { id: 2, name: "Custom QR Poster", price: 15 },
    { id: 3, name: "QR Keychain", price: 5 },
  ];

  const [products] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [order, setOrder] = useState(null);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  // Flow states
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [billModalOpen, setBillModalOpen] = useState(false);
  const [paymentFormOpen, setPaymentFormOpen] = useState(false); // <-- new

  // --- CART LOGIC ---
  const addToCart = (item) => {
    const exists = cart.find((c) => c.id === item.id);
    if (exists) {
      setCart(
        cart.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter((i) => i.id !== id));

  const updateQuantity = (id, change) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(item.quantity + change, 1) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // --- ORDER LOGIC ---
  const sendToKitchen = () => {
    setOrder({ items: cart, total, status: "Pending", id: Date.now().toString() });
    setCart([]);
    setOrderModalOpen(false);
    setBillModalOpen(true);
  };

  const handlePayment = async (phoneInput) => {
    if (!order) return;

    const fullPhone = `254${phoneInput.replace(/^0+/, "")}`;
    setLoading(true);

    try {
      socket.emit("joinOrderRoom", order.id);
      await initiatePayment(fullPhone, order.total, order.id);

      socket.on("paymentStatus", ({ checkoutId, status }) => {
        if (checkoutId === order.id) {
          setOrder((prev) => ({ ...prev, status }));
          setLoading(false);
          setPaymentFormOpen(false); // close form after payment complete
        }
      });
    } catch (err) {
      console.error(err);
      setOrder((prev) => ({ ...prev, status: "FAILED" }));
      setLoading(false);
    }
  };

  const retryPayment = () => setOrder({ ...order, status: "Pending" });

  const resetOrder = () => {
    setOrder(null);
    setPhone("");
    setPaymentFormOpen(false);
    setBillModalOpen(false);
  };

  return (
    <div className="min-h-screen p-6 bg-white text-black relative">
      <h1 className="text-3xl font-bold text-center mb-6">QR Pay Shop</h1>

      {/* Product List */}
      {!order && <ProductList products={products} addToCart={addToCart} />}

      {/* Floating Cart Icon */}
      {!order && cart.length > 0 && (
        <button
          onClick={() => setOrderModalOpen(true)}
          className="fixed bottom-6 right-6 bg-green-900 text-white p-4 rounded-full shadow-lg hover:bg-green-950 transition"
        >
          🛒 {cart.length}
        </button>
      )}

      {/* Order Modal */}
      {orderModalOpen && (
        <OrderModal
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          total={total}
          closeModal={() => setOrderModalOpen(false)}
          sendToKitchen={sendToKitchen}
        />
      )}

      {/* Bill Modal */}
      {billModalOpen && order && (
        <BillModal
          order={order}
          closeBill={() => setBillModalOpen(false)}
          proceedToPay={() => {
            setBillModalOpen(false);
            setPaymentFormOpen(true); // <-- open payment form on Pay Now
          }}
        />
      )}

      {/* Payment Form */}
      {paymentFormOpen && order && (
        <PaymentForm
          amount={order.total}
          phone={phone}
          setPhone={setPhone}
          handlePayment={handlePayment}
          loading={loading}
          setLoading={setLoading}
        />
      )}

      {/* Receipt */}
      {order && order.status !== "Pending" && !paymentFormOpen && !billModalOpen && (
        <Receipt order={order} resetOrder={resetOrder} retryPayment={retryPayment} />
      )}
    </div>
  );
}