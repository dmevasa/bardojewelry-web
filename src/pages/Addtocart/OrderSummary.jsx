import React from 'react';
import { ArrowLeft } from 'lucide-react';
import CouponIcon from '../../assets/icons/CouponIcon';
import { useDispatch } from 'react-redux';
import { removeCouponFromCart } from '../../Redux/Slice/cart';

const OrderSummary = ({ summary, itemsCount, setShowCouponModal, nextStep, prevStep, paymentMethod, coupon, shippingMethod }) => {
  const dispatch = useDispatch();

  const handleRemoveCoupon = () => {
    dispatch(removeCouponFromCart());
  };

  // Parse coupon discount from summary (backend already calculated it)
  const couponDiscount = summary ? summary.couponDiscount || 0 : 0;

  // Calculate charges
  const shippingCharges = shippingMethod === 'general' ? 70 : 0;
  const codCharges = 0; // No charge for COD as per instructions

  // Get subtotal and offer discount
  const subtotal = summary ? summary.subtotal || 0 : 0;
  const offerDiscount = summary ? summary.offerDiscount || 0 : 0;

  // Final total calculation: subtotal - offerDiscount - couponDiscount + shipping + cod
  const total = subtotal - offerDiscount - couponDiscount + shippingCharges + codCharges;

  return (
    <div className="bg-white rounded-lg p-6 h-fit">
      <div className="flex items-center justify-between mb-4 bg-[#f3f9f6] p-4">
        <div>
          <h3 className="text-[16px] flex">
            <CouponIcon className="text-green-700 text-2xl" /> Apply Coupons
          </h3>
          <p className="text-[12px] mt-[5px] text-gray-600">
            To reveal exclusive discounts and start saving instantly.
          </p>
        </div>
        <button
          onClick={() => setShowCouponModal(true)}
          className="px-3 py-2 bg-green-600 text-white rounded-sm hover:bg-green-700 text-[14px]"
        >
          Apply
        </button>
      </div>
      <div className="pt-4">
        <h3 className="mb-4 text-[16px]">
          Order Summary <span className="text-[#696661] text-[14px]">({itemsCount} items)</span>
        </h3>
        <div className="space-y-2 mb-4">
          <div className="flex justify-between">
            <span className="text-[#696661] text-[14px]">Subtotal</span>
            <span className="text-[14px]">₹{subtotal}</span>
          </div>
          <div className="flex justify-between text-green-600">
            <span className="text-[#696661] text-[14px]">Offer Discount</span>
            <span className="text-[14px]">-₹{offerDiscount}</span>
          </div>
          {coupon && coupon.code && couponDiscount > 0 && (
            <div className="flex justify-between text-green-600 items-center">
              <span className="text-[#696661] text-[14px]">Coupon Discount ({coupon.code})</span>
              <div className="flex items-center">
                <span className="text-[14px] mr-2">-₹{couponDiscount}</span>
                <button
                  className="text-[13px] text-red-800 cursor-pointer hover:underline"
                  onClick={handleRemoveCoupon}
                >
                  Remove
                </button>
              </div>
            </div>
          )}
          {shippingMethod === 'general' && (
            <div className="flex justify-between">
              <span className="text-[#696661] text-[14px]">Shipping Charges</span>
              <span className="text-[14px]">₹70</span>
            </div>
          )}
        </div>
        <div className="border-t pt-2 mb-6">
          <div className="flex justify-between text-lg">
            <span className="text-[16px]">Total</span>
            <span className="text-[16px]">
              ₹{total}
            </span>
          </div>
        </div>
        <button
          onClick={nextStep}
          className="w-full bg-[#b4853e] text-white py-3 mb-4 rounded-md"
        >
          {paymentMethod ? (paymentMethod === 'cod' ? 'Place Order' : 'Next to Pay') : 'Check Out'}
        </button>
        {prevStep && (
          <button
            onClick={prevStep}
            className="w-full text-[#b4853e] py-2 flex items-center justify-center gap-2 border border-[#b4853e] rounded-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        )}
        {!paymentMethod && (
          <button className="w-full text-[#b4853e] py-2 flex items-center justify-center gap-2 border border-[#b4853e] rounded-md">
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderSummary;