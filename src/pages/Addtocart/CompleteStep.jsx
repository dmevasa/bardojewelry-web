import React from 'react';
import { Check } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const CompleteStep = () => {
  const order = useSelector((state) => state.order.order.order) || {};
  console.log(order , "order");

  const navigate = useNavigate();

  const shippingAddressString = order.shippingAddress 
    ? `${order.shippingAddress.street}, ${order.shippingAddress.landmark ? `${order.shippingAddress.landmark}, ` : ''}${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.zipcode}, India`
    : 'N/A';

  return (
    <div className="max-w-3xl mx-auto text-center w-[80%]">
      <div className="bg-[#f8f8f8] rounded-lg p-[35px] mb-8">
        <div className="grid md:grid-cols-2 gap-6 text-left">
          <div className="text-center">
            <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-[16px] font-medium mb-6">Order Placed Successfully</h2>
            <p className="text-[14px] mb-2 text-[#696661]">
              Order No.: <span className="text-[14px] text-[#000000]">{order.OrderId || 'N/A'}</span>
            </p>
            <p className="text-[14px] text-[#696661]">
              Order Amount: <span className="text-[14px] text-[#000000]">₹{order.totalAmount || 'N/A'}</span>
            </p>
          </div>
          <div className="md:border-l pl-6 border-gray-300">
            <h3 className="mb-2">Shipping Details</h3>
            <p className="text-[#696661] text-[14px] mb-[5px]">{order.shippingAddress?.name || 'N/A'}</p>
            <p className="text-[#696661] text-[14px] mb-[5px]">
              {shippingAddressString}
            </p>
            <p className="text-[#696661] text-[14px] mb-[5px]">Mobile No. : {order.shippingAddress?.phone || 'N/A'}</p>
            <p className="text-[#696661] text-[14px] mb-[5px]">Email Id : {order.shippingAddress?.email || 'N/A'}</p>
            <h3 className="text-[16px] mb-2 mt-5">Payment Details</h3>
            <p className="text-[#696661] text-[14px]">
              Mode: <span className="text-[#000000]">{order.paymentMethod || 'N/A'}</span>
            </p>
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-4">
        <button className="px-6 py-2 bg-white border border-gray-300" onClick={()=>navigate("/")}>Continue Shopping</button>
        <button className="px-6 py-2 bg-[#b4853e] text-white" onClick={()=>navigate("/orders")}>View Order</button>
      </div>
    </div>
  );
};

export default CompleteStep;