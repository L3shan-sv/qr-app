// displays list based on category 
import MenuItemCard from "./MenuItemCard";

function Menulist({ items, addToOrder }) {
  if (!items) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      {items.map(item => (
        <MenuItemCard
          key={item.id}
          item={item}
          addToOrder={addToOrder}
        />
      ))}
    </div>
  );
}
export default Menulist