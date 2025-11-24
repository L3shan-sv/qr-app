function MenuItemcard({ item, addToOrder }){
    return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300 p-4 border border-gray-100 flex flex-col">
  <div className="flex justify-between items-start mb-3">
    <h3 className="font-semibold text-gray-800 text-lg leading-tight">{item.name}</h3>
    {item.isPopular && (
      <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full font-medium">
        Popular
      </span>
    )}
  </div>
  
  <div className="flex justify-between items-center mb-4">
    <p className="text-2xl font-bold text-gray-900">KES {item.price}</p>
    {item.originalPrice && (
      <p className="text-sm text-gray-500 line-through">KES {item.originalPrice}</p>
    )}
  </div>

  <div className="flex items-center justify-between mb-3">
    {item.rating && (
      <div className="flex items-center space-x-1">
        <div className="flex text-amber-400">
          {"★".repeat(Math.floor(item.rating))}
          {"☆".repeat(5 - Math.floor(item.rating))}
        </div>
        <span className="text-sm text-gray-600">({item.reviews})</span>
      </div>
    )}
    
    {item.stock && (
      <span className={`text-sm ${item.stock < 10 ? 'text-red-600' : 'text-green-600'}`}>
        {item.stock < 10 ? `${item.stock} left` : 'In Stock'}
      </span>
    )}
  </div>

  {item.description && (
    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
  )}

  <button 
    onClick={() => addToOrder(item)}
    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
  >
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
    <span>Add to Order</span>
  </button>
</div>
    )
}
export default MenuItemcard;