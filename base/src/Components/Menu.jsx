import { useState, useEffect } from "react";
import Categories from "./MenuCategories";
import Menulist from "./Menulist";
import OrderTray from "./OrderTray";
import { API_URL } from "../config";

export default function MenuPage() {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(null);
  const [items, setItems] = useState([]);
  const [order, setOrder] = useState([]);

  // Fetch categories
  useEffect(() => {
    fetch(`${API_URL}/categories`)
      .then(res => res.json())
      .then(data => {
        setCategories(data);
        if (data.length > 0) setCategory(data[0].name.toLowerCase());
      })
      .catch(err => console.error("Categories fetch error:", err));
  }, []);

  // Fetch items
  useEffect(() => {
    if (!category || categories.length === 0) return;

    fetch(`${API_URL}/items`)
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(item => {
          const cat = categories.find(c => c.id === item.category_id);
          return cat && cat.name.toLowerCase() === category;
        });
        setItems(filtered);
      })
      .catch(err => console.error("Items fetch error:", err));
  }, [category, categories]);

  // Add item to order
  const handleAddToOrder = (item) => {
    setOrder([...order, item]);
    // TODO: later connect to backend POST /order_items
  };

  return (
    <div className="grid grid-cols-4 gap-6 p-4">
      
      {/* Left: categories + menu items */}
      <div className="col-span-3">
        <Categories 
          categories={categories} 
          category={category} 
          setCategory={setCategory} 
        />
        <div className="mt-6 grid grid-cols-3 gap-4">
          <Menulist items={items} addToOrder={handleAddToOrder} />
        </div>
      </div>

      {/* Right: order tray */}
      <div className="col-span-1 sticky top-0 h-screen p-4 bg-white shadow-lg rounded-lg overflow-y-auto">
        <OrderTray order={order} />
      </div>

    </div>
  );
}
