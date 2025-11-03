import React, { useEffect } from "react";
import ProductCarousel from "../../Constant/ProductCarousel";
import { productget } from "../../Redux/Slice/product";
import { useDispatch, useSelector } from "react-redux";
import { getwishlist } from "../../Redux/Slice/wishlist";

function NecklaceSet() {
  const dispatch = useDispatch();
  const product = useSelector((state) => state.product?.productget || []);


  // fetch product + wishlist on mount
  

  // ✅ Defensive check: filter only if product is an array
  const necklaces = Array.isArray(product)
    ? product.filter((item) => item?.categoryname === "Necklaces").slice(0, 10)
    : [];

  console.log(necklaces, "necklaces");

  const necklacesSlug = necklaces[0]?.categoryslug;
console.log(necklacesSlug , "necklacesSlug");

  // ✅ Optional: handle empty or undefined product data gracefully
  if (!product || product.length === 0) {
    return (
      <div className="w-full text-center py-10 text-gray-500">
        Loading Necklace Set...
      </div>
    );
  }

if (necklaces.length === 0 || necklaces.every((item) => item.stock === 0)) {
  return null;
}

  return (
    <>
      <ProductCarousel title="Necklace Set" products={necklaces}  slug={necklacesSlug}/>
      <div className="w-full h-[200px] sm:h-[300px] md:h-[600px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://pub-fcbdfa5d08884a7fb45a0457f296badb.r2.dev/video/b/1724486867518.mp4"
            type="video/mp4"
          />
        </video>
      </div>
    </>
  );
}

export default NecklaceSet;
