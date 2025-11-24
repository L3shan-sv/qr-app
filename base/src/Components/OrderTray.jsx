export default function OrderTray({ order }) {
  const total = order.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your Order</h2>

      {order.length === 0 && <p className="text-gray-500">No items yet</p>}

      <div className="space-y-3">
        {order.map((item, index) => (
          <div key={index} className="flex justify-between items-center border-b border-gray-200 pb-2">
            <p className="text-gray-800">{item.name}</p>
            <p className="font-medium">KES {item.price}</p>
          </div>
        ))}
      </div>

      <hr className="my-4" />

      <div className="flex justify-between font-bold text-lg">
        <p>Total:</p>
        <p>KES {total}</p>
      </div>

      <button className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium transition-colors">
        Checkout
      </button>
    </div>
  );
}
