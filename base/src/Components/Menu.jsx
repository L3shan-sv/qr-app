import { useState, useEffect } from "react";
import Categories from "./MenuCategories";
import Menulist from "./Menulist";
import OrderTray from "./OrderTray";
import { API_URL } from "../config";
import { FiShoppingCart } from "react-icons/fi";

export default function MenuPage() {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(null);
  const [items, setItems] = useState([]);
  const [order, setOrder] = useState([]);
  const [orderId, setOrderId] = useState(null);
  const [isTrayOpen, setIsTrayOpen] = useState(false); // For tray toggle

  // Fetch categories
  useEffect(() => {
    fetch(`${API_URL}/categories`)
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        if (data.length > 0) setCategory(data[0].name.toLowerCase());
      });
  }, []);

  // Fetch items
  useEffect(() => {
    if (!category || categories.length === 0) return;

    fetch(`${API_URL}/items`)
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((item) => {
          const cat = categories.find((c) => c.id === item.category_id);
          return cat && cat.name.toLowerCase() === category;
        });
        setItems(filtered);
      });
  }, [category, categories]);

  // Add item to order
  const handleAddToOrder = async (item) => {
    try {
      let currentOrderId = orderId;

      if (!currentOrderId) {
        const res = await fetch(`${API_URL}/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ total_price: 0, status: "pending" }),
        });
        const data = await res.json();
        currentOrderId = data.id;
        setOrderId(currentOrderId);
      }

      const resItem = await fetch(`${API_URL}/order_items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          order_id: currentOrderId,
          item_id: item.id,
          quantity: 1,
        }),
      });

      const updatedOrder = await resItem.json();
      setOrder(updatedOrder.items);
    } catch (err) {
      console.error("Add to order error:", err);
    }
  };

  // Remove item from order
  const handleRemoveFromOrder = async (orderItemId) => {
    try {
      const res = await fetch(`${API_URL}/order_items/${orderItemId}`, {
        method: "DELETE",
      });
      const updatedOrder = await res.json();
      setOrder(updatedOrder.items);
    } catch (err) {
      console.error("Remove item error:", err);
    }
  };

  // Checkout
  const handleCheckout = async () => {
    if (!orderId) return;

    try {
      await fetch(`${API_URL}/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "completed" }),
      });

      setOrder([]);
      setOrderId(null);
      setIsTrayOpen(false);
      alert("Order submitted!");
    } catch (err) {
      console.error("Checkout error:", err);
    }
  };

  return (
    <div className="relative p-4">
      {/* Categories + Menu */}
      <Categories categories={categories} category={category} setCategory={setCategory} />
      <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <Menulist items={items} addToOrder={handleAddToOrder} />
      </div>

      {/* Cart Icon */}
      <button
        onClick={() => setIsTrayOpen(!isTrayOpen)}
        className="fixed bottom-5 right-5 z-50 bg-emerald-700 text-white p-4 rounded-full shadow-lg hover:bg-emerald-600 transition"
      >
        <FiShoppingCart size={24} />
        {order.length > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full text-white">
            {order.length}
          </span>
        )}
      </button>

      {/* Order Tray Pop-up */}
      {isTrayOpen && (
        <div className="fixed bottom-20 right-5 z-50">
          <OrderTray order={order} removeItem={handleRemoveFromOrder} checkout={handleCheckout} />
        </div>
      )}
    </div>
  );
}
