// import buttons from MenuCategorites  
import { useState } from "react";
//import { menuData } from "../Data";
import Categories from "./MenuCategories";
//import Menulist from "./Menulist";
//import OrderTray from "./OrderTray";

function Menu() {
const [category, setCategory] = useState("breakfast");
console.log("Current category:", category);
//const [order, setOrder] = useState([]);

//const handleAddToOrder = (item) => {
   //setOrder([...order, item]);
  //};

  return (
   <div>
      
      <Categories category={category} setCategory={setCategory} />
      
    </div>
    // placeholders for the menu buttons breakfast, lunch, dinner, drinks 
  );
}

export default Menu;