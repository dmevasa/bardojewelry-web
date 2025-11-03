import React from "react";
import ProductCarousel from "../../Constant/ProductCarousel";
import { useSelector } from "react-redux";


function FingerRing() {

  const product = useSelector((state) => state.product?.productget || []);
  console.log(product, "product finger ");

  const ring = Array.isArray(product)
  ? product.filter((item) => item?.categoryname === "Finger-Ring").slice(0, 10)
  : [];

console.log(ring, "ring");


const ringSlug = ring[0]?.categoryslug;

if (ring.length === 0 || ring.every((item) => item.stock === 0)) {
  return null;
}

  return <ProductCarousel title="Finger Rings" products={ring} slug={ringSlug} />;
}

export default FingerRing;