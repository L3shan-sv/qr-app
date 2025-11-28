import bgImg from "../assets/food.jpg";

function MenuItemCard({ item, addToOrder }) {
  // Placeholder image if backend has no image yet
  const placeholder = `${bgImg}`;

  return (
    <div className="bg-white/20 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:scale-[1.02] transition-all duration-300 w-full max-w-sm mx-auto">
      
      {/* IMAGE */}
      <div className="w-full h-40 overflow-hidden">
        <img
          src={item.image_url || placeholder}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* CONTENT */}
      <div className="p-4 text-white">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-xl tracking-wide">{item.name}</h3>

          {item.isPopular && (
            <span className="bg-amber-200/80 text-amber-900 text-xs px-2 py-1 rounded-full font-medium">
              ★ Popular
            </span>
          )}
        </div>

        {/* PRICE */}
        <p className="text-lg font-semibold text-emerald-300 mb-2">
          KES {item.price}
        </p>

        {/* DESCRIPTION */}
        {item.description && (
          <p className="text-gray-200 text-sm opacity-90 line-clamp-2 mb-4">
            {item.description}
          </p>
        )}

        {/* ADD BUTTON */}
        <button
          onClick={() => addToOrder(item)}
          className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-semibold py-2 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2"
        >
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6v12m6-6H6"
            />
          </svg>
          <span>Add to Order</span>
        </button>
      </div>
    </div>
  );
}

export default MenuItemCard;
