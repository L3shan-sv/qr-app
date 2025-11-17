// import buttons from MenuCategorites  
import { useState } from "react";
import  {menuData}  from "../Data.js";
import Categories from "./MenuCategories";
import Menulist from "./Menulist";
import OrderTray from "./OrderTray";

function Menu() {
const [category, setCategory] = useState("breakfast");
console.log("Current category:", category);


const [order, setOrder] = useState([]);

const handleAddToOrder = (item) => {
   setOrder([...order, item]);
  };

  return (
   <div>
      
      <Categories category={category} setCategory={setCategory} />
      <Menulist 
        items={menuData[category]} 
        addToOrder={handleAddToOrder} 
      />
      <OrderTray order={order} />
    </div>
    
  );
}

export default Menu;