import React from "react";
import ProductCarousel from "../../Constant/ProductCarousel";
import { recent } from "../../Constant/Constant";



function RecentlyViewed() {
  return <ProductCarousel title="Recently Viewed" products={recent} />;
}

export default RecentlyViewed;