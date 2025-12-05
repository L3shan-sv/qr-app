// src/components/CartIcon.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Cart from "./Cart";
import { FiShoppingCart } from "react-icons/fi";

export default function CartIcon({ cart = [], removeFromCart, total, proceedToPay }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [bounce, setBounce] = useState(false);

  // Trigger bounce animation when cart changes
  useEffect(() => {
    if (cart.length > 0) {
      setBounce(true);
      const timer = setTimeout(() => setBounce(false), 300);
      return () => clearTimeout(timer);
    }
  }, [cart.length]);

  return (
    <>
      {/* Floating Cart Icon */}
      <button
        onClick={() => setCartOpen(!cartOpen)}
        className="fixed bottom-6 right-6 bg-green-900 text-white p-4 rounded-full shadow-lg hover:bg-green-950 transition-transform"
      >
        <motion.div
          animate={bounce ? { scale: [1, 1.3, 1] } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <FiShoppingCart size={24} />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              {cart.length}
            </span>
          )}
        </motion.div>
      </button>

      {/* Slide-in Cart Panel */}
      <AnimatePresence>
        {cartOpen && cart.length > 0 && (
          <motion.div
            key="cart-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-20 right-6 bg-white border shadow-xl p-6 rounded-lg w-80 z-50"
          >
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              total={total}
              proceedToPay={proceedToPay}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}