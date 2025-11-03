import React, { useEffect, useState } from 'react';
import { X, Copy } from 'lucide-react';
import img2 from '../../assets/images/coupen.png';
import { useDispatch, useSelector } from 'react-redux';
import { coupenget, coupengetbyid } from '../../Redux/Slice/coupen';
import { getproductfromcart } from '../../Redux/Slice/cart';
import { toast } from 'react-toastify';

const CouponModal = ({ showCouponModal, setShowCouponModal }) => {
  const dispatch = useDispatch();
  const { coupenget: { coupon: allcoupen = [], isLoading = false, error = null } } = useSelector(
    (state) => state.coupenget || { coupenget: {} }
  );

  const [couponCode, setCouponCode] = useState('');
  const [localError, setLocalError] = useState(null);

  // Fetch coupons when modal opens
  useEffect(() => {
    if (showCouponModal) {
      dispatch(coupenget()).catch(() => {
        setLocalError('Failed to fetch coupons. Please try again.');
      });
    }
  }, [dispatch, showCouponModal]);

  // Check coupon validity
  const isValidCoupon = (coupon) => {
    if (!coupon?.isactive) return false;
    const now = new Date();
    const start = new Date(coupon.startdate);
    const end = new Date(coupon.enddate);
    return now >= start && now <= end;
  };

  // Filter valid coupons
  const validCoupons = allcoupen.filter(isValidCoupon);

  // Copy coupon code to input
  const copyToInput = (code) => {
    setCouponCode(code);
    toast.info('Coupon code copied!', {
      className: "custom-toast",
      bodyClassName: "custom-toast-body"
    });
  };

  // Handle apply coupon
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error('Please enter a coupon code.', {
        className: "custom-toast",
        bodyClassName: "custom-toast-body"
      });
      return;
    }

    const coupon = allcoupen.find(
      (c) => c.code.toUpperCase() === couponCode.toUpperCase()
    );

    if (!coupon) {
      toast.error('Invalid coupon code.', {
        className: "custom-toast",
        bodyClassName: "custom-toast-body"
      });
      return;
    }

    if (!isValidCoupon(coupon)) {
      toast.error('Coupon is invalid or expired.', {
        className: "custom-toast",
        bodyClassName: "custom-toast-body"
      });
      return;
    }

    try {
      // Fetch updated cart with coupon applied
      const cartResult = await dispatch(getproductfromcart(coupon.code)).unwrap();
      
      // Display the message from the API response
      if (cartResult.message) {
        toast.success(cartResult.message, {
          className: "custom-toast",
          bodyClassName: "custom-toast-body"
        });
      } else {
        toast.success('Coupon applied successfully!', {
          className: "custom-toast",
          bodyClassName: "custom-toast-body"
        });
      }

      // Close modal
      setShowCouponModal(false);
      setCouponCode('');
    } catch (err) {
      console.error('Failed to apply coupon:', err);
      toast.error(err.message || 'Failed to apply coupon. Please try again.', {
        className: "custom-toast",
        bodyClassName: "custom-toast-body"
      });
      setLocalError('Failed to apply coupon.');
    }
  };

  if (!showCouponModal) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-4 max-w-md w-full mx-4 shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-semibold text-gray-800">Save Big Today!</h3>
          <button
            onClick={() => {
              setShowCouponModal(false);
              setCouponCode('');
              setLocalError(null);
            }}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info */}
        <p className="text-[#696661] mb-3 text-xs">
          Redeem your coupon and save big on your order today!
        </p>

        {/* Input */}
        <div className="flex gap-2 mb-4 border border-gray-300 rounded-sm overflow-hidden">
          <input
            type="text"
            placeholder="Enter coupon code"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleApplyCoupon();
              }
            }}
            className="flex-1 p-2 text-sm text-gray-700 focus:outline-none"
          />
          <button
            onClick={handleApplyCoupon}
            className="px-3 py-1 bg-[#b4853e] text-white text-sm font-medium hover:bg-[#a07636] transition-colors"
          >
            Apply
          </button>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="text-center py-6">
            <p className="text-gray-600 text-sm">Loading coupons...</p>
          </div>
        )}

        {/* Error */}
        {error || localError ? (
          <div className="text-center py-6 text-red-600 text-sm">
            <p>{error || localError}</p>
          </div>
        ) : validCoupons.length === 0 && !isLoading ? (
          // No coupons
          <div className="text-center py-6">
            <div className="w-24 h-24 mx-auto mb-3 flex items-center justify-center">
              <img src={img2} alt="No Coupons" className="object-contain" />
            </div>
            <p className="text-black font-medium text-sm">No coupons found!</p>
            <p className="text-xs text-gray-500 mt-1">
              Add items to your cart to see eligible coupons.
            </p>
          </div>
        ) : !isLoading ? (
          // Coupon List
          <div className="space-y-2 max-h-48 overflow-y-auto">
            <h4 className="text-sm font-medium text-gray-800 mb-2">Available Coupons</h4>
            {validCoupons.map((coupon) => (
              <div
                key={coupon._id}
                className="border border-gray-200 rounded-sm p-2 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-[#b4853e]">{coupon.code}</span>
                    <button
                      onClick={() => copyToInput(coupon.code)}
                      className="flex items-center text-xs text-blue-600 hover:text-blue-800"
                    >
                      <Copy className="w-3 h-3 mr-1" /> Copy
                    </button>
                  </div>
                  <p className="text-xs text-gray-700">
                    {coupon.discountType === 'fixed'
                      ? `₹${coupon.discountfixedvalue} off`
                      : `${coupon.discountpercentagevalue}% off`}{' '}
                    • Min ₹{coupon.minorderamount}
                  </p>
                  <p className="text-xs text-gray-500">
                    Valid till {new Date(coupon.enddate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default CouponModal;