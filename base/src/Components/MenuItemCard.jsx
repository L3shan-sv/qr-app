function MenuItemcard({ item, addToOrder }){
    return (
    <div >
      <h3>{item.name}</h3>
      <p>KES {item.price}</p>
      <button onClick={() => addToOrder(item)}>Add to order</button>
    </div>
    )
}
export default MenuItemcard;