import { useState, useEffect } from "react";
import Categories from "./MenuCategories";
import Menulist from "./Menulist";
import OrderTray from "./OrderTray";

function Menu() {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(null);
  const [items, setItems] = useState([]);
  const [order, setOrder] = useState([]);

  // 1️⃣ Fetch categories on mount
  useEffect(() => {
    fetch("http://localhost:5555/categories")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        setCategory(data[0]?.name.toLowerCase()); // default category
      });
  }, []);

  // 2️⃣ Fetch items whenever category changes
  useEffect(() => {
    if (!category) return;
    
    fetch("http://localhost:5555/items")
      .then((res) => res.json())
      .then((data) => {
        // Filter items by selected category
        const filtered = data.filter(
          (item) =>
            item.category_id &&
            categories.find(
              (c) =>
                c.id === item.category_id &&
                c.name.toLowerCase() === category
            )
        );

        setItems(filtered);
      });
  }, [category, categories]);

  const handleAddToOrder = (item) => {
    setOrder([...order, item]);
  };

  return (
    <div>
      <Categories category={category} setCategory={setCategory} />
      <Menulist items={items} addToOrder={handleAddToOrder} />
      <OrderTray order={order} />
    </div>
  );
}

export default Menu;
