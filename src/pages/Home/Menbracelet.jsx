import React from "react";
import ProductCarousel from "../../Constant/ProductCarousel";
import { useSelector } from "react-redux";



function Menbracelet() {

  const product = useSelector((state) => state.product?.productget || []);
  console.log(product, "product menbracelet");

  const menbracelet = Array.isArray(product)
  ? product.filter((item) => item?.categoryname === "Mens Bracelet").slice(0, 10)
  : [];

console.log(menbracelet, "menbracelet");

console.log(menbracelet[0]?.categoryslug , "menbracelet slug");

const menbraceletSlug = menbracelet[0]?.categoryslug;
console.log(menbraceletSlug , "menbraceletSlug");

if (menbracelet.length === 0 || menbracelet.every((item) => item.stock === 0)) {
  return null;
}

  return <ProductCarousel title="Mens Bracelet" products={menbracelet} slug={menbraceletSlug} />;
}

export default Menbracelet;