import axios from "axios";

const base_url = "https://fakestoreapi.com";

export const AllProducts = async () => {
  try {
    const response = await axios.get(`${base_url}/products`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error.message);
    throw error;
  }
};
