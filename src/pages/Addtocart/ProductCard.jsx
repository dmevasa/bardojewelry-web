import React, { useEffect, useState } from 'react';
import { BadgePercent, ChevronRight, Minus, Plus } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { decrementquntity, incrementquntity } from '../../Redux/Slice/cart';
import CheckBadgeIcon from '../../assets/icons/CheckBadgeIcon';
import cartimage from '../../assets/images/cart.png';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, quantity, onRemove, onMoveToWishlist }) => {
  if (!product) return null;

  const imageSrc = product.images?.[0] || '/placeholder.png';
  const dispatch = useDispatch();
  const navigate = useNavigate();

  console.log(product ,"product");

  // Assume product.stock exists from backend data (available quantity)
  const stock = product.stock || 0; // Default to 0 if not available

  // Use finalPrice and offerDiscount from product data
  const totalPrice = product.finalPrice || product.price * quantity;
  const offerDiscount = product.offerDiscount || 0;

  // Handle increment with stock check
  const handleIncrement = () => {
    if (quantity < stock) {
      dispatch(incrementquntity(product.productId));
    } else {
      // Optional: Show a message or toast that stock limit reached
      alert('Cannot add more. Stock limit reached.');
    }
  };

  // Handle decrement (already prevents below 1 in slice, but can add min check if needed)
  const handleDecrement = () => {
    if (quantity > 1) {
      dispatch(decrementquntity(product.productId));
    }
  };

  return (
    <div className="border-y border-gray-300 pb-[15px] relative pt-5">
      {/* Wishlist + Remove */}
      <div className="absolute top-2 right-2 md:flex space-x-2 hidden">
        <div
          className="text-[13px] text-gray-900 cursor-pointer hover:underline"
          onClick={() => onMoveToWishlist?.(product.productId)}
        >
          Move to wishlist
        </div>
        <div className="w-px h-4 bg-gray-300" />
        <div
          className="text-[13px] text-red-800 cursor-pointer hover:underline"
          onClick={() => onRemove?.(product.productId)}
        >
          Remove
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col md:flex-row items-start md:items-center md:justify-between gap-4">
        <div className="flex flex-row gap-4 w-full">
          <img onClick={() => navigate(`/checkout/${product.productId}`)}
            src={imageSrc}
            alt={product.title}
            className="w-24 h-28 sm:w-27 sm:h-35 object-cover flex-shrink-0 rounded-md cursor-pointer"
          />
          <div className="flex-1 min-w-0">
            <p className="text-[#696661] text-[12px]">SKU: {product.sku || '—'}</p>
            <h4 onClick={() => navigate(`/checkout/${product.productId}`)} className="text-[14px] font-medium cursor-pointer">{product.title}</h4>
1
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-[14px] font-semibold">₹{product.price}</span>
              {product.originalprice && (
                <span className="text-gray-600 line-through text-[14px]">
                  ₹{product.originalprice}
                </span>
              )}
              {product.discount && (
                <span className="text-[#b4853e] text-[12px]">
                  ({product.discount}% OFF)
                </span>
              )}
            </div>

            {/* Stock Info (Optional: Display remaining stock) */}
            <p className="text-[12px] text-gray-500 mt-1">
              In Stock: {stock} available
            </p>

            {/* Offer Boxes */}
            {product.specialdeal && product.offer && (
              <div className="space-y-3">
                {product.offer.type === 'flat' && (
                  <div className="bg-[#e6f3ed] border border-green-200 rounded-sm p-3 relative w-full sm:w-[70%] mt-[10px]">
                    <div className="absolute -top-0 left-0">
                      <div className="bg-green-600 text-white text-xs px-3 py-1 relative font-medium">
                        <div className="flex items-center gap-1">
                          <CheckBadgeIcon size={15} /> Special Deal
                        </div>
                        <span className="absolute top-0 right-0 w-2 h-full bg-[#e6f3ed] [clip-path:polygon(0_0,100%_0,100%_100%)]"></span>
                      </div>
                    </div>
                    <div className="flex items-start justify-between mt-4">
                      <div>
                        <h2 className="text-green-900 text-sm">Get ₹{product.offer.value} Off</h2>
                        <p className="text-xs text-gray-600 mt-1">
                          {product.offer.description}
                        </p>
                      </div>
                      <ChevronRight className="text-green-600 w-6 h-6 mt-1 flex-shrink-0" />
                    </div>
                  </div>
                )}

                {product.offer.type === 'percent' && (
                  <div className="bg-[#f7f3eb] border border-[#b4853e5c] rounded-sm p-3 flex items-center justify-between w-full sm:w-[75%]">
                    <div className="flex items-center gap-2">
                      <BadgePercent className="text-amber-600 w-5 h-5 flex-shrink-0" />
                      <span className="text-amber-800 text-sm font-medium">
                        Buy any {product.offer.buyQty} & Get {product.offer.value}% Off
                      </span>
                    </div>
                    <ChevronRight className="text-amber-600 w-4 h-4 flex-shrink-0" />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Quantity & Total */}
        <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-3 mt-3 md:mt-0 md:flex-shrink-0">
          <div className="flex border border-gray-200 p-[2px] flex-shrink-0">
            <button
              onClick={handleDecrement}
              disabled={quantity <= 1}
              className={`w-8 h-8 border-gray-300 flex items-center justify-center hover:bg-gray-50 focus:outline-none select-none ${quantity <= 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
              type="button"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="mx-4 font-[8px] w-8 text-center flex items-center justify-center">
              {quantity}
            </span>
            <button
              onClick={handleIncrement}
              disabled={quantity >= stock}
              className={`w-8 h-8 border-gray-300 flex items-center justify-center hover:bg-gray-50 focus:outline-none select-none ${quantity >= stock ? 'opacity-50 cursor-not-allowed' : ''}`}
              type="button"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="w-20 text-right flex-shrink-0">
            <span className="text-lg font-bold">
              ₹{totalPrice}
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Buttons */}
      <div className="flex justify-around mt-[10px] p-[7px] border-y border-gray-300 md:hidden">
        <div
          className="text-[14px] text-gray-600 cursor-pointer"
          onClick={() => onRemove(product.productId)}
        >
          Remove
        </div>
        <div
          className="text-[14px] text-gray-600 cursor-pointer"
          onClick={() => onMoveToWishlist?.(product.productId)}
        >
          Move To Wishlist
        </div>
      </div>
    </div>
  );
};

export default ProductCard;