import React from "react";
import ProductCarousel from "../../Constant/ProductCarousel";
import { newarrival } from "../../Constant/Constant";



function Newarrival() {
  return <ProductCarousel title="New Arrival" products={newarrival} />;
}

export default Newarrival;