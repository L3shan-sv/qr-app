import {
  Coffee,
  Sandwich,
  Drumstick,
  Utensils,
  Pizza,
  IceCream,
  Circle,
} from "lucide-react";

function Categories({ categories, category, setCategory }) {
  // Map categories → icons
  const iconMap = {
    drinks: Coffee,
    burgers: Sandwich,
    chicken: Drumstick,
    fries: Utensils,
    pizza: Pizza,
    desserts: IceCream,
  };

  return (
    <div className="flex flex-wrap gap-4 justify-center items-center w-full py-4">
      {categories.map((c) => {
        const key = c.name.toLowerCase();
        const Icon = iconMap[key] || Circle;

        const isActive = category === key;

        return (
          <button
            key={c.id}
            onClick={() => setCategory(key)}
            className={`w-28 h-28 flex flex-col items-center justify-center 
              rounded-2xl shadow-md transition-all duration-300 
              border border-white/20 backdrop-blur-lg bg-white/10
              hover:bg-white/20 hover:scale-105 
              ${isActive ? "ring-4 ring-emerald-400 bg-white/20" : ""}`}
          >
            <Icon className="w-8 h-8 mb-2 text-white" />
            <span className="text-white font-medium text-sm">{c.name}</span>
          </button>
        );
      })}
    </div>
  );
}

export default Categories;
