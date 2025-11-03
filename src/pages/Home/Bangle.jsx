import React from "react";
import ProductCarousel from "../../Constant/ProductCarousel";
import { useSelector } from "react-redux";

function Bangle() {
  const product = useSelector((state) => state.product?.productget || []);

  // Filter products for "Bangles" category and stock > 0
  const bangle = Array.isArray(product)
    ? product
        .filter((item) => item?.categoryname === "Bangles" && item?.stock > 0)
        .slice(0, 10)
    : [];

  // Get the category slug from the first valid product
  const bangleSlug = bangle[0]?.categoryslug;

  // If no valid products (with stock > 0), return null
  if (bangle.length === 0 || bangle.every((item) => item.stock === 0)) {
    return null;
  }

  return <ProductCarousel title="Bangles" products={bangle} slug={bangleSlug} />;
}

export default Bangle;