import React, { useEffect, useState } from 'react';
import { FileCheck, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { getadressbook, toggleisdefaultadressbook } from '../../Redux/Slice/adressbook';

// Modal Component
const AddressSelectModal = ({ isOpen, onClose, addresses, onSelectAddress, selectedAddressId }) => {
  if (!isOpen) return null;

  const addre = addresses.adressbook || []; // Fallback to empty array

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-medium">Select Delivery Address</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Address List */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          {addre.length > 0 ? (
            <div className="space-y-4">
              {addre.map((address) => (
                <div
                  key={address._id}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    selectedAddressId === address._id
                      ? 'border-[#b4853e] bg-[#fef9f0]'
                      : 'border-gray-300 hover:border-[#b4853e]'
                  }`}
                  onClick={() => onSelectAddress(address)}
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <input
                        type="radio"
                        checked={selectedAddressId === address._id}
                        onChange={() => onSelectAddress(address)}
                        className="w-5 h-5 text-[#b4853e] accent-[#b4853e]"
                      />
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="font-medium text-base mb-2">
                        {address.name}
                      </div>
                      <div className="text-sm text-gray-600 mb-1">
                        +91 {address.contactNo || 'N/A'}
                      </div>
                      <div className="text-sm text-gray-600">
                        {address.address1}, {address.address2 && `${address.address2}, `}
                        {address.landmark && `${address.landmark}, `}
                        {address.city}, {address.state} - {address.pincode}, {address.country || 'India'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No saved addresses found. Please add a new address.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t p-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#b4853e] text-white rounded hover:bg-[#a07535] transition-colors"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

// Main AddressStep Component
const AddressStep = ({ formData, handleInputChange, formErrors = {} }) => { // Added formErrors prop with default empty object
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  
  const adressbook = useSelector((state) => state.adressbook.adressbook.adressbook) || [];
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getadressbook());
  }, [dispatch]);

  // Find and pre-fill default address on component mount
  useEffect(() => {
    if (adressbook.length > 0) {
      const defaultAddress = adressbook.find(addr => addr.isDefault === true);
      if (defaultAddress && !formData.contactName) {
        fillFormWithAddress(defaultAddress);
        setSelectedAddressId(defaultAddress._id);
      }
    }
  }, [adressbook, formData.contactName]); // Added dependency to prevent re-fill if already filled

  const fillFormWithAddress = (address) => {
    const updatedFormData = {
      ...formData,
      contactName: address.name || '',
      contactNo: address.contactno || '',
      email: address.email || '',
      addressLine1: address.address1 || '',
      addressLine2: address.address2 || '',
      landmark: address.landmark || '',
      city: address.city || '',
      pinCode: address.pincode ? String(address.pincode) : '', // Ensure pinCode is string
      state: address.state || '',
    };

    Object.keys(updatedFormData).forEach(key => {
      handleInputChange({ target: { name: key, value: updatedFormData[key] } });
    });
  };

  const handleSelectAddress = (address) => {
    setSelectedAddressId(address._id);
    fillFormWithAddress(address);
    
    if (!address.isDefault) {
      dispatch(toggleisdefaultadressbook(address._id))
        .then(() => {
          dispatch(getadressbook());
        });
    }
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[22.4px]">Delivery Address</h2>
        <button 
          onClick={openModal}
          className="flex items-center gap-1 text-[#b4853e] hover:text-[#a07535] transition-colors"
        >
          <FileCheck className="w-5 h-5" />
          <span>Select Address</span>
        </button>
      </div>
      
      <div className="space-y-3">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative w-full">
            <input
              type="text"
              id="contactName"
              name="contactName"
              value={formData.contactName}
              onChange={handleInputChange}
              placeholder=" "
              required
              className="peer w-full border border-[#dadce0] rounded-sm h-12 px-3 pt-5 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
            />
            <label
              htmlFor="contactName"
              className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                formData.contactName ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
              }`}
            >
              Contact Person Name
            </label>
            {formErrors.contactName && <p className="text-red-500 text-xs mt-1">{formErrors.contactName}</p>}
          </div>
          <div className="relative w-full">
            <input
              type="text"
              id="contactNo"
              name="contactNo"
              value={formData.contactNo}
              onChange={handleInputChange}
              placeholder=" "
              className="peer w-full border border-[#dadce0] rounded-sm px-3 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
            />
            <label
              htmlFor="contactNo"
              className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                formData.contactNo ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
              }`}
            >
              Contact No.
            </label>
            {formErrors.contactNo && <p className="text-red-500 text-xs mt-1">{formErrors.contactNo}</p>}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative w-full">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder=" "
              className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
            />
            <label
              htmlFor="email"
              className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                formData.email ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
              }`}
            >
              Email Id (Optional)
            </label>
            {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative w-full">
            <input
              type="text"
              id="addressLine1"
              name="addressLine1"
              value={formData.addressLine1}
              onChange={handleInputChange}
              placeholder=" "
              className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
            />
            <label
              htmlFor="addressLine1"
              className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                formData.addressLine1 ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
              }`}
            >
              Address Line 1
            </label>
            {formErrors.addressLine1 && <p className="text-red-500 text-xs mt-1">{formErrors.addressLine1}</p>}
          </div>
          <div className="relative w-full">
            <input
              type="text"
              id="addressLine2"
              name="addressLine2"
              value={formData.addressLine2}
              onChange={handleInputChange}
              placeholder=" "
              className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
            />
            <label
              htmlFor="addressLine2"
              className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                formData.addressLine2 ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
              }`}
            >
              Address Line 2 (Optional)
            </label>
            {formErrors.addressLine2 && <p className="text-red-500 text-xs mt-1">{formErrors.addressLine2}</p>}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative w-full">
            <input
              type="text"
              id="landmark"
              name="landmark"
              value={formData.landmark}
              onChange={handleInputChange}
              placeholder=" "
              className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
            />
            <label
              htmlFor="landmark"
              className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                formData.landmark ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
              }`}
            >
              Landmark (Optional)
            </label>
            {formErrors.landmark && <p className="text-red-500 text-xs mt-1">{formErrors.landmark}</p>}
          </div>
          <div className="relative w-full">
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder=" "
              className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
            />
            <label
              htmlFor="city"
              className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                formData.city ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
              }`}
            >
              City
            </label>
            {formErrors.city && <p className="text-red-500 text-xs mt-1">{formErrors.city}</p>}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative w-full mb-[18px]">
            <input
              type="text"
              id="pinCode"
              name="pinCode"
              value={formData.pinCode}
              onChange={handleInputChange}
              placeholder=" "
              className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
            />
            <label
              htmlFor="pinCode"
              className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                formData.pinCode ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
              }`}
            >
              Pin Code
            </label>
            {formErrors.pinCode && <p className="text-red-500 text-xs mt-1">{formErrors.pinCode}</p>}
          </div>
          <div className="relative w-full mb-[18px]">
            <select
              id="state"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-4 pb-2 text-sm focus:border focus:border-[#b4853e] focus:outline-none bg-white"
            >
              <option value="" disabled hidden></option>
              <option value="Gujarat">Gujarat</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Rajasthan">Rajasthan</option>
            </select>
            <label
              htmlFor="state"
              className={`absolute left-3 text-[13px] transition-all pointer-events-none ${
                formData.state ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
              }`}
            >
              State
            </label>
            {formErrors.state && <p className="text-red-500 text-xs mt-1">{formErrors.state}</p>}
          </div>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            name="sameAddress"
            checked={formData.sameAddress}
            onChange={handleInputChange}
            className="mr-2 accent-[#b4853e]"
          />
          <span className="text-sm">My delivery and billing addresses are the same.</span>
        </div>

        {!formData.sameAddress && (
          <div className="pt-2">
            <h3 className="text-[22.4px] mb-4">Billing Address</h3>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative w-full">
                  <input
                    type="text"
                    id="billingName"
                    name="billingName"
                    value={formData.billingName}
                    onChange={handleInputChange}
                    placeholder=" "
                    className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
                  />
                  <label
                    htmlFor="billingName"
                    className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                      formData.billingName ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
                    }`}
                  >
                    Enter Billing / Legal Name
                  </label>
                  {formErrors.billingName && <p className="text-red-500 text-xs mt-1">{formErrors.billingName}</p>}
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative w-full">
                  <input
                    type="text"
                    id="billingAddress1"
                    name="billingAddress1"
                    value={formData.billingAddress1}
                    onChange={handleInputChange}
                    placeholder=" "
                    className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
                  />
                  <label
                    htmlFor="billingAddress1"
                    className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                      formData.billingAddress1 ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
                    }`}
                  >
                    Address Line 1
                  </label>
                  {formErrors.billingAddress1 && <p className="text-red-500 text-xs mt-1">{formErrors.billingAddress1}</p>}
                </div>
                <div className="relative w-full">
                  <input
                    type="text"
                    id="billingAddress2"
                    name="billingAddress2"
                    value={formData.billingAddress2}
                    onChange={handleInputChange}
                    placeholder=" "
                    className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
                  />
                  <label
                    htmlFor="billingAddress2"
                    className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                      formData.billingAddress2 ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
                    }`}
                  >
                    Address Line 2 (Optional)
                  </label>
                  {formErrors.billingAddress2 && <p className="text-red-500 text-xs mt-1">{formErrors.billingAddress2}</p>}
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative w-full">
                  <input
                    type="text"
                    id="billingCity"
                    name="billingCity"
                    value={formData.billingCity}
                    onChange={handleInputChange}
                    placeholder=" "
                    className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
                  />
                  <label
                    htmlFor="billingCity"
                    className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                      formData.billingCity ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
                    }`}
                  >
                    City
                  </label>
                  {formErrors.billingCity && <p className="text-red-500 text-xs mt-1">{formErrors.billingCity}</p>}
                </div>
                <div className="relative w-full">
                  <input
                    type="text"
                    id="billingPin"
                    name="billingPin"
                    value={formData.billingPin}
                    onChange={handleInputChange}
                    placeholder=" "
                    className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-3 pb-[11px] text-sm focus:border focus:border-[#b4853e] focus:outline-none"
                  />
                  <label
                    htmlFor="billingPin"
                    className={`absolute left-3 text-[13px] transition-all duration-200 pointer-events-none ${
                      formData.billingPin ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
                    }`}
                  >
                    Pin Code
                  </label>
                  {formErrors.billingPin && <p className="text-red-500 text-xs mt-1">{formErrors.billingPin}</p>}
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative w-full">
                  <select
                    id="billingState"
                    name="billingState"
                    value={formData.billingState}
                    onChange={handleInputChange}
                    className="peer w-full border border-[#dadce0] rounded-sm px-2 pt-4 pb-2 text-sm focus:border focus:border-[#b4853e] focus:outline-none bg-white"
                  >
                    <option value="" disabled hidden></option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Maharashtra">Maharashtra</option>
                  </select>
                  <label
                    htmlFor="billingState"
                    className={`absolute left-3 text-[13px] transition-all pointer-events-none ${
                      formData.billingState ? '-top-2 bg-white px-1 text-[#b68c4d]' : 'top-3 text-gray-400'
                    }`}
                  >
                    State
                  </label>
                  {formErrors.billingState && <p className="text-red-500 text-xs mt-1">{formErrors.billingState}</p>}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <AddressSelectModal
        isOpen={isModalOpen}
        onClose={closeModal}
        addresses={adressbook}
        onSelectAddress={handleSelectAddress}
        selectedAddressId={selectedAddressId}
      />
    </>
  );
};

export default AddressStep;