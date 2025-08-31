import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useFetchData from "../costumhooks/useFetchData";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { data, loading, error } = useFetchData(
    `https://fakestoreapi.com/products/${id}`
  );
  console.log(data);

  useEffect(() => {
    if (data) {
      setProduct(data);
    }
  }, [data, id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-semibold text-gray-500">Loading...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-semibold text-red-500">
          Something went wrong
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {product && (
        <div className="border border-gray-300 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-96 object-cover rounded-lg shadow-md"
          />
          <div className="mt-6">
            <h3 className="text-3xl font-semibold text-gray-800">
              {product.title}
            </h3>
            <p className="text-sm text-gray-600 mt-2">{product.description}</p>
            <div className="flex items-center mt-4">
              <p className="text-lg font-bold text-gray-900">
                ${product.price}
              </p>
              <span className="ml-4 text-sm text-gray-500">Free Shipping</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Rating: {product.rating.rate} ({product.rating.count} ratings)
            </p>
            <div className="mt-6">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-all">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailsPage;