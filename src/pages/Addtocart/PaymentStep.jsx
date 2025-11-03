import React from 'react';

const PaymentStep = ({ paymentMethod, setPaymentMethod, shippingMethod, setShippingMethod }) => {
  return (
    <div>
      <h2 className="mb-6 text-[23px]">Shipping Method</h2>
      <div className="space-y-4 border rounded border-gray-400">
        <label className="flex items-center p-4 cursor-pointer">
          <input 
            type="radio" 
            name="shipping" 
            value="general" 
            checked={shippingMethod === 'general'} 
            onChange={e => setShippingMethod(e.target.value)} 
            className="mr-4 accent-[#b4853e]" 
          />
          General Shipping
          <span className="ml-auto text-[#b4853e]">₹70</span>
        </label>
          <span className="ml-2 text-gray-500">3-5 Days Delivery</span>
      </div>
      <h2 className="mt-6 mb-6 text-[23px]">Payment Method</h2>
      <div className="space-y-4">
        <div className='border border-gray-400 rounded'>
          <label className="flex items-center p-4 cursor-pointer">
          <input 
            type="radio" 
            name="payment" 
            value="prepaid" 
            checked={paymentMethod === 'prepaid'} 
            onChange={e => setPaymentMethod(e.target.value)} 
            className="mr-4 accent-[#b4853e]" 
          />
          Online Payment
          </label>
          <span className="ml-2 text-gray-500">Pay using Credit card, Debit card, UPI</span>
        </div>
        <div className='border border-gray-400 rounded'>
          <label className="flex items-center p-4 cursor-pointer">
          <input 
            type="radio" 
            name="payment" 
            value="cod" 
            checked={paymentMethod === 'cod'} 
            onChange={e => setPaymentMethod(e.target.value)} 
            className="mr-4 accent-[#b4853e]" 
          />
          Cash on Delivery
          </label>
          <span className="ml-2 text-gray-500">Pay at door steps</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentStep;