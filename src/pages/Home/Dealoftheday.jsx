import React from "react";
import ProductCarousel from "../../Constant/ProductCarousel";
import { dealoftheday } from "../../Constant/Constant";



function Dealoftheday() {
  return <ProductCarousel title="Deal of the Day" products={dealoftheday} />;
}

export default Dealoftheday;