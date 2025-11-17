// use to switch categories 
function Categories({ category, setCategory }){
    return (
    <div style={{ display: "flex", gap: "1rem" }}>
      <button onClick={() => setCategory("breakfast")}>
        Breakfast
      </button>
      <button onClick={() => setCategory("lunch")}>
        Lunch
      </button>
      <button onClick={() => setCategory("dinner")}>
        Dinner
      </button>
      <button onClick={() => setCategory("drinks")}>
        Drinks
      </button>
    </div>
    )
}
export default Categories
