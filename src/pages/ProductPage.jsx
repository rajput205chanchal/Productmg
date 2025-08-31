import React, { useEffect, useState } from "react";
import { AllProducts } from "../service/apiService";
import ProductCard from "../components/ProductCard";

const ProductPage = ({ viewCards }) => {
  const [products, setProducts] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await AllProducts();
        setProducts(viewCards ? response.slice(0, 6) : response);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);
  return (
    <div>
      <ProductCard products={products} />
    </div>
  );
};

export default ProductPage;