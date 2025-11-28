import MenuItemCard from "./MenuItemCard";

function Menulist({ items, addToOrder }) {
  if (!items) return <p>Loading...</p>;

  return (
    <div className="grid gap-6 grid-cols-[repeat(auto-fill,minmax(220px,1fr))] w-full">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
          addToOrder={addToOrder}
        />
      ))}
    </div>
  );
}

export default Menulist;
