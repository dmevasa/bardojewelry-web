import React from "react";
import ProductCarousel from "../../Constant/ProductCarousel";
import { useSelector } from "react-redux";



function Chainpendent() {

  const product = useSelector((state) => state.product?.productget || []);
  console.log(product, "product chainpendent");

  const chainpendent = Array.isArray(product)
  ? product.filter((item) => item?.categoryname === "Chain pendant").slice(0, 10)
  : [];

console.log(chainpendent, "chainpendent");

console.log(chainpendent[0]?.categoryslug , "chainpendent slug");

const chainpendentSlug = chainpendent[0]?.categoryslug;
console.log(chainpendentSlug , "chainpendentSlug");

if (chainpendent.length === 0 || chainpendent.every((item) => item.stock === 0)) {
  return null;
}

  return <ProductCarousel title="Chain pendant" products={chainpendent} slug={chainpendentSlug} />;
}

export default Chainpendent;