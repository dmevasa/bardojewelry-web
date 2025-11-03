import React from "react";
import ProductCarousel from "../../Constant/ProductCarousel";
import { useSelector } from "react-redux";



function Sareepin() { 

  const product = useSelector((state) => state.product?.productget || []);
  console.log(product, "product sareepin");

  const sareepin = Array.isArray(product)
  ? product.filter((item) => item?.categoryname === "Saree Pin").slice(0, 10)
  : [];

console.log(sareepin, "sareepin");

console.log(sareepin[0]?.categoryslug , "sareepin slug");

const sareepinSlug = sareepin[0]?.categoryslug;
console.log(sareepinSlug , "sareepinSlug");

if (sareepin.length === 0 || sareepin.every((item) => item.stock === 0)) {
  return null;
}

  return <ProductCarousel title="Saree Pin" products={sareepin} slug={sareepinSlug} />;
}

export default Sareepin;