import React from "react";
import HomeBanner from "../components/HomeBanner";
import ProductPage from "./productpage";



const Home = () => {
  return (
    <div>
      <HomeBanner />
      <ProductPage viewCards={true} />
    </div>
  );
};

export default Home;