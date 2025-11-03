import React, { useEffect, useState } from 'react';
import { Home } from 'lucide-react';
import StepIndicator from './StepIndicator';
import CouponModal from './CouponModal';
import ShoppingCartStep from './ShoppingCartStep';
import AddressStep from './AddressStep';
import PaymentStep from './PaymentStep';
import Specialdeal from '../Home/Specialdeal';
import CompleteStep from './CompleteStep.jsx';
import OrderSummary from './OrderSummary';
import { useDispatch, useSelector } from 'react-redux';
import { getproductfromcart, removecart } from '../../Redux/Slice/cart';
import { placeorder } from '../../Redux/Slice/order';
import { toast } from 'react-toastify';
import { getadressbook } from '../../Redux/Slice/adressbook';
import cartimage from '../../assets/images/cart.png';
import { useNavigate } from 'react-router-dom';

const CheckoutFlow = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('prepaid');
  const [shippingMethod, setShippingMethod] = useState('general');
  const [formData, setFormData] = useState({
    contactName: '',
    email: '',
    contactNo: '',
    addressLine1: '',
    addressLine2: '',
    landmark: '',
    city: '',
    state: '',
    pinCode: '',
    billingName: '',
    billingAddress1: '',
    billingAddress2: '',
    billingCity: '',
    billingState: '',
    billingPin: '',
    sameAddress: true,
    addStatutory: false,
    companyName: '',
    gstNo: '',
  });
  const [formErrors, setFormErrors] = useState({});

  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const navigate = useNavigate();
  const cartdata = cart.cart.cart || [];
  const summarydata = cart.summary || { subtotal: 0, offerDiscount: 0, totalAmount: 0, couponDiscount: 0 };
  const coupondata = cart.coupon || null;
  const adressbook = useSelector((state) => state.adressbook.adressbook.adressbook) || [];

  useEffect(() => {
    dispatch(getproductfromcart());
    dispatch(getadressbook()); // Fetch addresses on mount
  }, [dispatch]);

  // Pre-fill form with default address if available
  useEffect(() => {
    if (adressbook.length > 0) {
      const defaultAddress = adressbook.find(addr => addr.isDefault === true);
      if (defaultAddress && !formData.contactName) {
        setFormData((prev) => ({
          ...prev,
          contactName: defaultAddress.name || '',
          contactNo: defaultAddress.contactno || '',
          email: defaultAddress.email || '',
          addressLine1: defaultAddress.address1 || '',
          addressLine2: defaultAddress.address2 || '',
          landmark: defaultAddress.landmark || '',
          city: defaultAddress.city || '',
          state: defaultAddress.state || '',
          pinCode: defaultAddress.pincode ? String(defaultAddress.pincode) : '', // Ensure string
        }));
      }
    }
  }, [adressbook]);

  const steps = [
    { id: 1, title: 'Shopping Cart', icon: 'ShoppingCart' },
    { id: 2, title: 'Address', icon: 'MapPin' },
    { id: 3, title: 'Shipping & Payment', icon: 'CreditCard' },
    { id: 4, title: 'Complete', icon: 'CheckCircle' },
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear error on change
    setFormErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateStep2 = () => {
    const errors = {};
    if (!formData.contactName.trim()) errors.contactName = 'Contact Person Name is required';
    if (!formData.contactNo.trim()) errors.contactNo = 'Contact No. is required';
    if (!formData.addressLine1.trim()) errors.addressLine1 = 'Address Line 1 is required';
    if (!formData.city.trim()) errors.city = 'City is required';
    if (!formData.state) errors.state = 'State is required';
    if (!formData.pinCode || !String(formData.pinCode).trim()) errors.pinCode = 'Pin Code is required'; // Fixed with String()

    // Validate email if provided (optional but if filled, check format)
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Invalid email format';

    // Billing address if not same
    if (!formData.sameAddress) {
      if (!formData.billingName.trim()) errors.billingName = 'Billing Name is required';
      if (!formData.billingAddress1.trim()) errors.billingAddress1 = 'Billing Address Line 1 is required';
      if (!formData.billingCity.trim()) errors.billingCity = 'Billing City is required';
      if (!formData.billingState) errors.billingState = 'Billing State is required';
      if (!formData.billingPin || !String(formData.billingPin).trim()) errors.billingPin = 'Billing Pin Code is required'; // Fixed with String()
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      toast.error('Please fill all required fields correctly.');
    }
    return Object.keys(errors).length === 0;
  };

  const nextStep = () => {
    if (currentStep === 2 && !validateStep2()) {
      return;
    }
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handlePlaceOrder = async () => {
    if (!paymentMethod) {
      toast.error('Please select a payment method.');
      return;
    }

    const shippingAddress = {
      name: formData.contactName,
      phone: formData.contactNo,
      email: formData.email,
      street: `${formData.addressLine1}${formData.addressLine2 ? `, ${formData.addressLine2}` : ''}`,
      landmark: formData.landmark,
      city: formData.city,
      state: formData.state,
      zipcode: formData.pinCode,
    };

    let data = {
      shippingAddress,
      isBillingAddressSame: formData.sameAddress,
      items: cartdata.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
      paymentMethod: paymentMethod === 'cod' ? 'COD' : 'PREPAID',
      couponcode: coupondata?.code || '',
    };

    if (!formData.sameAddress) {
      data.billingAddress = {
        name: formData.billingName,
        street: `${formData.billingAddress1}${formData.billingAddress2 ? `, ${formData.billingAddress2}` : ''}`,
        city: formData.billingCity,
        state: formData.billingState,
        zipcode: formData.billingPin,
      };
    }

    try {
      await dispatch(placeorder(data)).unwrap();
      setCurrentStep(4);
    } catch (err) {
      console.error('Failed to place order:', err);
      toast.error('Failed to place order. Please try again.');
    }
  };

  const getNextStepHandler = () => {
    if (currentStep === 3) {
      return handlePlaceOrder;
    }
    return nextStep;
  };

  const renderStepContent = () => {
    if (cartdata.length === 0) {
      return (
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
      );
    }

    switch (currentStep) {
      case 1:
        return <ShoppingCartStep setShowCouponModal={setShowCouponModal} />;
      case 2:
        return (
          <AddressStep
            formData={formData}
            handleInputChange={handleInputChange}
            formErrors={formErrors}
          />
        );
      case 3:
        return (
          <PaymentStep
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            shippingMethod={shippingMethod}
            setShippingMethod={setShippingMethod}
          />
        );
      case 4:
        return <CompleteStep />;
      default:
        return <ShoppingCartStep setShowCouponModal={setShowCouponModal} />;
    }
  };

  return (
    <div className="min-h-screen">
      <div className="bg-[#f4f3ef]">
        <div className="container px-4 py-2 w-[90%] mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Home className="w-4 h-4" />
            <span>Home</span>
            <span>›</span>
            <span>Shopping Cart</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {cartdata.length > 0 && (
          <>
            <StepIndicator steps={steps} currentStep={currentStep} />
            <div className="grid lg:grid-cols-3 gap-8 w-[90%] mx-auto">
              <div className="lg:col-span-2">{renderStepContent()}</div>

              {
                currentStep !== 4 && (
                  <OrderSummary
                    setShowCouponModal={setShowCouponModal}
                    nextStep={getNextStepHandler()}
                    prevStep={currentStep > 1 ? prevStep : undefined}
                summary={summarydata}
                itemsCount={cartdata.length}
                coupon={coupondata}
                paymentMethod={currentStep === 3 ? paymentMethod : undefined}
                shippingMethod={currentStep === 3 ? shippingMethod : undefined}
              />
                )
              }
            </div>
          </>
        )}
        {cartdata.length === 0 && renderStepContent()}
      </div>

      <CouponModal showCouponModal={showCouponModal} setShowCouponModal={setShowCouponModal} />
      <Specialdeal />
    </div>
  );
};

export default CheckoutFlow;