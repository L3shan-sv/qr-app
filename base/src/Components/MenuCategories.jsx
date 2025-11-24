// use to switch categories 
function Categories({ category, setCategory }){
    return (
   <div className="flex flex-wrap gap-4 justify-center items-center">
  <button
    onClick={() => setCategory("breakfast")}
    className="w-24 h-24 flex items-center justify-center bg-neutral-primary-soft border-4 border-default rounded-full shadow-xs text-center"
  >
    Breakfast
  </button>

  <button
    onClick={() => setCategory("lunch")}
    className="w-24 h-24 flex items-center justify-center bg-neutral-primary-soft border-4 border-default rounded-full shadow-xs text-center"
  >
    Lunch
  </button>

  <button
    onClick={() => setCategory("dinner")}
    className="w-24 h-24 flex items-center justify-center bg-neutral-primary-soft border-4 border-default rounded-full shadow-xs text-center"
  >
    Dinner
  </button>

  <button
    onClick={() => setCategory("drinks")}
    className="w-24 h-24 flex items-center justify-center bg-neutral-primary-soft border-4 border-default rounded-full shadow-xs text-center"
  >
    Drinks
  </button>
</div>
    )
}
export default Categories
