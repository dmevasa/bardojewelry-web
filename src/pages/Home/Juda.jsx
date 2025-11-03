import React from "react";
import ProductCarousel from "../../Constant/ProductCarousel";
import { useSelector } from "react-redux";



function Juda() {

  const product = useSelector((state) => state.product?.productget || []);
  console.log(product, "product juda");

  const juda = Array.isArray(product)
  ? product.filter((item) => item?.categoryname === "Juda").slice(0, 10)
  : [];

console.log(juda, "juda");

console.log(juda[0]?.categoryslug , "juda slug");

const judaSlug = juda[0]?.categoryslug;
console.log(judaSlug , "judaSlug");

if (juda.length === 0 || juda.every((item) => item.stock === 0)) {
  return null;
}

  return <ProductCarousel title="Juda" products={juda} slug={judaSlug} height={"h-60"}/>;
}

export default Juda;