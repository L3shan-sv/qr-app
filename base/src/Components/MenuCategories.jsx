function Categories({ categories, category, setCategory }) {
  return (
    <div className="flex flex-wrap gap-4 justify-center items-center">
      {categories.map((c) => (
        <button
          key={c.id}
          onClick={() => setCategory(c.name.toLowerCase())}
          className={`w-24 h-24 flex items-center justify-center 
            bg-neutral-primary-soft border-4 border-default 
            rounded-full shadow-xs text-center
            ${category === c.name.toLowerCase() ? "ring-4 ring-black" : ""}`}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}

export default Categories;
