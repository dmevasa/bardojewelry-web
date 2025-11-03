import React, { useEffect, useState, useCallback } from "react";
import Cookies from "js-cookie";
import { createPortal } from "react-dom";
import Cart from "../assets/icons/Cart";
import { Heart, BadgePercent, Star } from "lucide-react";
import SignIn from "../pages/auth/signIn/SignIn";
import { useDispatch, useSelector } from "react-redux";
import { createcart } from "../Redux/Slice/cart";
import { useNavigate } from "react-router-dom";
import {
  createwishlist,
  removewishlist,
  getwishlist,
  clearwishlist,
} from "../Redux/Slice/wishlist";

function ProductCard({ product, height }) {
  const [liked, setLiked] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlist = useSelector(
    (state) => state.wishlist?.wishlist?.wishlist || []
  );

  const token = Cookies.get("accesstoken");

  // Update liked state only if token & wishlist exist
  const updateLikedState = useCallback(() => {
    if (!token || !product?._id || !Array.isArray(wishlist)) return;
    const isLiked = wishlist.some((wl) =>
      wl?.product?.some((p) => p?.productid === product._id)
    );
    setLiked((prev) => (prev !== isLiked ? isLiked : prev));
  }, [token, wishlist, product?._id]);

  useEffect(() => {
    updateLikedState();
  }, [updateLikedState]);

  // Clear wishlist when user logs out
  useEffect(() => {
    if (!token) {
      setLiked(false);
      dispatch(clearwishlist());
    } else {
      // Fetch wishlist only when token exists
      // dispatch(getwishlist());
    }
  }, [token, dispatch]);

  const handleHeartClick = (e) => {
    e.stopPropagation();
    if (!token) {
      setShowSignIn(true);
      return;
    }

    if (liked) {
      dispatch(removewishlist(product._id));
      setLiked(false);
    } else {
      dispatch(createwishlist(product._id));
      setLiked(true);
    }
  };

  const handleSignInClose = () => {
    setShowSignIn(false);
    const token = Cookies.get("accesstoken");
    if (token) dispatch(getwishlist());
  };

  const goToProduct = () => {
    if (product?._id && product?.categoryslug) {
      navigate(`/checkout/${product._id}`);
    }
  };

  const handleCart = (e) => {
    e.stopPropagation();
    if (!token) {
      setShowSignIn(true);
      return;
    }
    if (product?._id) dispatch(createcart({ productId: product._id }));
  };

  const averageRating = product?.averageRating || 0;
  const fullStars = Math.floor(averageRating);
  const hasHalfStar = averageRating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  // Check if product is valid and has stock > 0
  if (!product || !product._id || !product.tital || product.stock <= 0) return null;

  return (
    <>
      <div
        className="bg-white rounded-sm overflow-hidden relative group hover:transition duration-300 cursor-pointer"
        onClick={goToProduct}
      >
        {/* Product Image */}
        <div className="relative">
          <img
            src={product?.productimage?.[0] || ""}
            alt={product?.tital || "Product"}
            className={`w-full ${height || "h-64 md:h-80"} object-cover transition-transform duration-300`}
            onError={(e) => (e.target.style.display = "none")}
          />

          {/* Heart Icon */}
          <div
            className={`absolute top-3 right-3 transition-opacity duration-300 ${
              liked ? "" : "opacity-0 group-hover:opacity-100"
            }`}
          >
            <button
              onClick={handleHeartClick}
              className="bg-white rounded-full p-2 shadow hover:scale-110 transition"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  liked ? "text-red-500 fill-red-500" : "text-gray-600"
                }`}
              />
            </button>
          </div>

          {/* Add to Cart */}
          <div
            onClick={handleCart}
            className="absolute left-0 right-0 bottom-0 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <div className="w-full bg-white text-gray-800 px-4 py-2 text-sm rounded-none">
              <div className="p-2 border border-gray-300 rounded-[1px] flex items-center justify-center gap-2">
                <Cart className="w-4 h-4 text-gray-600" />
                <span>Add To Cart</span>
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product?.specialdeal && (
              <div className="px-3 py-1 text-xs font-medium text-white bg-teal-500 shadow-md">
                Special Deal
              </div>
            )}
            {product?.trending && (
              <div className="px-3 py-1 text-xs font-medium text-white bg-[#533d99] shadow-md">
                Trending
              </div>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="p-3">
          <h3 className="text-sm md:text-base font-medium line-clamp-2 truncate">
            {product?.tital || "Untitled Product"}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm md:text-base font-semibold">
              ₹{product?.price || 0}
            </span>
            {product?.originalprice && (
              <span className="text-xs line-through text-gray-400">
                ₹{product.originalprice}
              </span>
            )}
            {product?.discount && (
              <span className="text-xs md:text-sm text-orange-600">
                ({product.discount}% Off)
              </span>
            )}
          </div>

          {/* Rating Stars */}
          {averageRating > 0 && (
            <div className="flex items-center gap-1 mt-2">
              {Array(fullStars)
                .fill()
                .map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-yellow-400 fill-yellow-400"
                  />
                ))}
              {hasHalfStar && (
                <Star
                  key="half"
                  className="w-4 h-4 text-yellow-400"
                  style={{ clipPath: "inset(0 50% 0 0)" }}
                />
              )}
              {Array(emptyStars)
                .fill()
                .map((_, i) => (
                  <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
                ))}
              {product?.totalReviews > 0 && (
                <span className="text-xs text-gray-600 ml-1">
                  ({product.totalReviews})
                </span>
              )}
            </div>
          )}

          {/* Marquee */}
          {product?.offers && (
            <div className="w-full overflow-hidden bg-[#f7f2eb] rounded-md px-2 py-1 mt-2">
              <div className="marquee flex animate-marquee">
                {[...Array(2)].map((_, i) => (
                  <div className="marquee-content flex" key={i}>
                    <span className="flex items-center gap-2 mr-10 whitespace-nowrap">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#b87a2c] text-white flex-shrink-0">
                        <BadgePercent size={12} strokeWidth={2} />
                      </span>
                      <span>{product.offers}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <style jsx>{`
          .marquee-content {
            display: flex;
            align-items: center;
            white-space: nowrap;
            flex-shrink: 0;
          }
          .animate-marquee {
            display: flex;
            width: max-content;
            animation: marquee 20s linear infinite;
          }
          .marquee:hover {
            animation-play-state: paused;
          }
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}</style>
      </div>

      {/* Sign In Modal */}
      {showSignIn &&
        createPortal(
          <SignIn open={showSignIn} onClose={handleSignInClose} />,
          document.body
        )}
    </>
  );
}

export default ProductCard;