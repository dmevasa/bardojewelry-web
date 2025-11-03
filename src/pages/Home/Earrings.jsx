import React from "react";
import ProductCarousel from "../../Constant/ProductCarousel";
import { earringss } from "../../Constant/Constant";
import { useSelector } from "react-redux";


function Earrings() {

  const product = useSelector((state) => state.product?.productget || []);

  const earrings = Array.isArray(product)
  ? product.filter((item) => item?.categoryname === "Earrings").slice(0, 10)
  : [];

console.log(earrings, "earrings");

console.log()

const earringsSlug = earrings[0]?.categoryslug;
console.log(earringsSlug , "earringsSlug");

if (earrings.length === 0 || earrings.every((item) => item.stock === 0)) {
  return null;
}

  
  return <ProductCarousel title="Earrings" products={earrings} slug={earringsSlug} />;
}

export default Earrings;