import React, { useEffect } from 'react';
import ProductCard from './ProductCard';
import { useDispatch, useSelector } from 'react-redux';
import { getproductfromcart, removeproduct } from '../../Redux/Slice/cart';
import { createwishlist } from '../../Redux/Slice/wishlist';
import cartimage from '../../assets/images/cart.png';
import { useNavigate } from 'react-router-dom';

const ShoppingCartStep = ({ setShowCouponModal }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);

  const cartdata = cart.cart.cart || [];

  useEffect(() => {
    dispatch(getproductfromcart());
  }, [dispatch]);

  return (
    <>
      <h2 className="mb-6 text-[23px]">
        Shopping Cart <span className="text-[#b4853e] text-[14px] ml-[10px]">{cartdata.length} Items</span>
      </h2>
      {cartdata.length === 0 ? (
        <div className="text-center py-12">
          <img src={cartimage} alt="Empty Cart" className="mx-auto mb-4 w-32 h-32" />
          <p className="text-gray-500 text-lg">Your cart is empty!</p>
          <p className="text-gray-500 text-md mb-6">There is nothing in your cart. Let's add some items.</p>
          <button
            onClick={() => window.location.href = '/'} // Redirect to home or shop page
            className="px-6 py-3 bg-[#b4853e] text-white rounded-md hover:bg-[#a07535] transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        cartdata.map((item) => (
          <ProductCard
            key={item._id}
            product={item}
            quantity={item.quantity}
            onRemove={() => dispatch(removeproduct(item.productId))}
            onMoveToWishlist={async () => {
              try {
                await dispatch(createwishlist(item.productId)).unwrap();
                await dispatch(removeproduct(item.productId)).unwrap();
                console.log("Moved to wishlist and removed from cart");
              } catch (err) {
                console.error("Error moving to wishlist:", err);
                alert('Failed to move to wishlist. Please try again.');
              }
            }}
          />
        ))
      )}
    </>
  );
};

export default ShoppingCartStep;