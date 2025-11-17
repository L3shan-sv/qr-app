export default function OrderTray({ order }) {

  const total = order.reduce((sum, item) => sum + item.price, 0);

  return (
    <div >
      <h2>Your Order</h2>

      {order.length === 0 && <p>No items yet</p>}

      {order.map((item, index) => (
        <p key={index}>{item.name} - {item.price}</p>
      ))}

      <hr />
      <h3>Total: KES {total}</h3>
    </div>
  );
}
