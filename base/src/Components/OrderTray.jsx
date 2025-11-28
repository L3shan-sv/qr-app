export default function OrderTray({ order, removeItem, checkout }) {
  const total = order.reduce(
    (sum, item) => sum + item.item_price * (item.quantity || 1),
    0
  );

  return (
    <div className="w-full max-w-sm bg-black/20 backdrop-blur-xl shadow-xl rounded-2xl p-5 border border-white/30 text-white">
      <h2 className="text-2xl font-semibold mb-5 tracking-wide text-black">
        Your Order
      </h2>

      {order.length === 0 && (
        <p className="text-gray-300 italic text-sm">No items added yet.</p>
      )}

      <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
        {order.map((item) => (
          <div
            key={item.order_item_id}
            className="flex justify-between items-center bg-white/10 rounded-xl px-3 py-3 shadow-inner"
          >
            <div>
              <p className="font-medium text-black">{item.item_name}</p>
              {item.quantity > 1 && (
                <p className="text-xs text-black-300">x{item.quantity}</p>
              )}
            </div>

            <div className="flex items-center space-x-3">
              <p className="font-semibold">KES {item.item_price}</p>

              <button
                onClick={() => removeItem(item.order_item_id)}
                className="text-gray-400 hover:text-gray-200 transition-colors text-xl leading-none"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <hr className="border-white/20 my-5" />

      <div className="flex justify-between font-semibold text-lg text-white mb-4">
        <p>Total</p>
        <p>KES {total.toFixed(2)}</p>
      </div>

      <button
        onClick={checkout}
        className="w-full bg-emerald-950 hover:bg-emerald-900 text-white py-3 rounded-xl font-semibold shadow-lg transition-all"
      >
        Checkout
      </button>
    </div>
  );
}
