import React from "react";

export default function ProductList({ products, addToCart }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="border p-4 rounded-lg shadow hover:shadow-lg transition cursor-pointer hover:scale-105 duration-200"
        >
          <h2 className="text-xl font-semibold text-green-900">{product.name}</h2>
          <p className="text-lg font-bold text-green-800">Ksh {product.price}</p>
          <button
            onClick={() => addToCart(product)}
            className="mt-3 w-full bg-green-900 text-white py-2 rounded-lg font-semibold hover:bg-green-950 transition"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}