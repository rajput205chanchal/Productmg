import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ products }) => {
  return (
    <>
      <h2 className="text-2xl font-bold text-center  text-gray-800 mt-10">
        Products
      </h2>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 p-10">
        {products &&
          products.map((product) => (
            <div
              key={product.id}
              className="border border-gray-300 p-4 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <h3 className="text-lg font-semibold mt-4 text-gray-800">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  {product.description.slice(0, 200)}
                </p>
                <p className="text-lg font-bold text-gray-900 mt-2">
                  ${product.price}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Rating: {product.rating.rate} ({product.rating.count} ratings)
                </p>
              </Link>
            </div>
          ))}
      </div>
    </>
  );
};

export default ProductCard;