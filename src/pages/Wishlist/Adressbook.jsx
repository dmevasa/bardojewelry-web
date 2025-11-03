import React, { useEffect, useRef, useState } from "react";
import add from "../../assets/images/adress.png";
import { useDispatch, useSelector } from "react-redux";
import { getadressbook, createadressbook, updateadressbook, deleteadressbook, getadressbookbyid } from "../../Redux/Slice/adressbook";

export default function AddressManager() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [focus, setFocus] = useState({});
  const [values, setValues] = useState({});
  const [openId, setOpenId] = useState(null); // Track which dropdown is open
  const dropdownRefs = useRef({}); // Store refs for each dropdown

  // Redux state
  const dispatch = useDispatch();
  const { adressbook, getbyidadressbook, loading, isError } = useSelector((state) => state.adressbook);

  // Access the deeply nested addresses array from getadressbook
  const addresses = Array.isArray(adressbook?.adressbook?.adressbook) ? adressbook.adressbook.adressbook : [];

  // Access the address data from getadressbookbyid
  const editAddress = getbyidadressbook?.adressbook?.adressbook?.[0] || {};

  // Log for debugging
  console.log("Addresses from getadressbook:", addresses);
  console.log("Edit address from getadressbookbyid:", editAddress);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openId !== null) {
        const dropdownEl = dropdownRefs.current[openId];
        if (dropdownEl && !dropdownEl.contains(event.target)) {
          setOpenId(null);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openId]);

  // Fetch addresses on mount
  useEffect(() => {
    dispatch(getadressbook());
  }, [dispatch]);

  // Set form values when getbyid data changes (for edit)
  useEffect(() => {
    if (editId && editAddress && Object.keys(editAddress).length > 0) {
      setValues({
        name: editAddress.name || "",
        contact: editAddress.contact || editAddress.contactno || "",
        email: editAddress.email || "",
        address1: editAddress.address1 || "",
        address2: editAddress.address2 || "",
        landmark: editAddress.landmark || "",
        city: editAddress.city || "",
        pincode: editAddress.pincode?.toString() || "",
        state: editAddress.state || "",
        country: editAddress.country || "India",
      });
    }
  }, [editAddress, editId]);

  // Helper function to check if input is focused or has value
  const isFocused = (field, value) => focus[field] || (value && value.toString().trim() !== "");

  // Handle input changes
  const handleInputChange = (field, value) => {
    setValues({ ...values, [field]: value });
  };

  // Reset form data when modal closes
  const closeModal = () => {
    setIsModalOpen(false);
    setEditId(null);
    setValues({});
    setFocus({});
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate required fields
    const requiredFields = ["name", "contact", "address1", "city", "pincode", "state"];
    const missingFields = requiredFields.filter((field) => !values[field] || values[field].toString().trim() === "");
    if (missingFields.length > 0) {
      alert(`Please fill in the following required fields: ${missingFields.join(", ")}`);
      return;
    }

    // Validate pincode
    if (!/^\d{6}$/.test(values.pincode)) {
      alert("Pincode must be a 6-digit number");
      return;
    }

    // Prepare payload with correct field mapping
    const payload = {
      name: values.name,
      contactno: values.contact, // Map contact to contactno for API consistency
      email: values.email || "",
      address1: values.address1,
      address2: values.address2 || "",
      landmark: values.landmark || "",
      city: values.city,
      state: values.state,
      pincode: Number(values.pincode) || null,
      country: values.country || "India",
      isDefault: values.isDefault || false,
    };

    console.log("Submitting payload:", payload);

    try {
      if (editId) {
        dispatch(updateadressbook({ id: editId, data: payload })).then(() => {
          dispatch(getadressbook());
          closeModal();
        });
      } else {
        dispatch(createadressbook(payload)).then(() => {
          dispatch(getadressbook());
          closeModal();
        });
      }
    } catch (error) {
      console.error("Error submitting address:", error);
      alert("Failed to save address. Please try again.");
    }
  };

  // Handle delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      try {
        dispatch(deleteadressbook(id)).then(() => {
          dispatch(getadressbook());
        });
      } catch (error) {
        console.error("Error deleting address:", error);
        alert("Failed to delete address. Please try again.");
      }
    }
  };

  // Handle edit
  const handleEdit = (id) => {
    setEditId(id);
    dispatch(getadressbookbyid(id));
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 p-4 max-w-7xl mx-auto">
      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b4853e] mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading addresses...</p>
        </div>
      )}

      {/* Error State */}
      {isError && !loading && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <p className="text-red-600 font-medium">Error: {isError.message || "Failed to fetch addresses"}</p>
          <button
            onClick={() => dispatch(getadressbook())}
            className="mt-2 bg-red-600 text-white px-4 py-2 rounded-md text-sm hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !isError && addresses.length === 0 && (
        <div className="bg-white p-12 text-center rounded-lg shadow-md">
          <div className="mb-6">
            <div className="mx-auto w-40 h-30 flex items-center justify-center mb-4">
              <img src={add} alt="No Address" className="w-full h-full object-contain" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-800">No Address yet!</h3>
            <p className="text-gray-500">You haven't added any address!</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#b4853e] text-white px-8 py-3 rounded-md hover:bg-[#b4853e]/90 transition-colors"
          >
            Add New Address
          </button>
        </div>
      )}

      {/* Addresses List */}
      {!loading && !isError && addresses.length > 0 && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Addresses Book</h2>
            <button
              onClick={() => {
                setEditId(null);
                setValues({});
                setIsModalOpen(true);
              }}
              className="text-[#b4853e] px-6 py-2 rounded-md hover:bg-[#b4853e]/10 transition-colors"
            >
              + Add New Address
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {addresses.map((addr) => (
              <div
                key={addr._id}
                className="bg-white p-4 border border-gray-200 rounded-lg relative shadow-sm hover:shadow-md transition-shadow"
              >
                {/* 3-dot menu */}
                <div className="absolute top-3 right-3" ref={(el) => (dropdownRefs.current[addr._id] = el)}>
                  <div className="relative">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenId(openId === addr._id ? null : addr._id);
                      }}
                      className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                      ⋮
                    </button>
                    {openId === addr._id && (
                      <div className="absolute right-0 mt-2 w-28 bg-white shadow-md rounded-md border border-gray-200 z-10">
                        <button
                          className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(addr._id);
                            setOpenId(null);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(addr._id);
                            setOpenId(null);
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Address details */}
                <h3 className="text-gray-800 font-semibold mb-2">{addr.name || "N/A"}</h3>
                <p className="text-sm text-gray-600 mb-1">{addr.contact || addr.contactno || "N/A"}</p>
                <p className="text-sm text-gray-600 mb-1">{addr.email || "N/A"}</p>
                <p className="text-sm text-gray-700">
                  {addr.address1 || "N/A"}
                  {addr.address2 && `, ${addr.address2}`}
                  {addr.landmark && `, ${addr.landmark}`}
                  , {addr.city || "N/A"} - {addr.pincode || "N/A"}, {addr.state || "N/A"}
                </p>
                {addr.isDefault && (
                  <span className="inline-block mt-2 px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                    Default Address
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 flex items-start justify-center bg-black/50 z-50 p-4 overflow-y-auto"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative my-8 mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
            >
              ✕
            </button>

            <h2 className="text-lg font-semibold mb-4">{editId ? "Edit Address" : "Add New Address"}</h2>

            {/* FORM */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Name */}
              <div className="relative w-full">
                <label
                  className={`absolute left-3 transition-all duration-200
                    ${isFocused("name", values.name) ? "text-[12px] -top-2 text-[#b4853e] bg-white px-1" : "text-[13px] top-3 text-gray-400"} pointer-events-none`}
                >
                  Name *
                </label>
                <input
                  type="text"
                  value={values.name || ""}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  onFocus={() => setFocus({ ...focus, name: true })}
                  onBlur={() => setFocus({ ...focus, name: false })}
                  className="w-full px-3 pt-4 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b4853e] text-sm"
                  required
                />
              </div>

              {/* Contact */}
              <div className="relative w-full">
                <label
                  className={`absolute left-3 transition-all duration-200
                    ${isFocused("contact", values.contact) ? "text-[12px] -top-2 text-[#b4853e] bg-white px-1" : "text-[13px] top-3 text-gray-400"} pointer-events-none`}
                >
                  Contact No. *
                </label>
                <input
                  type="tel"
                  value={values.contact || ""}
                  onChange={(e) => handleInputChange("contact", e.target.value)}
                  onFocus={() => setFocus({ ...focus, contact: true })}
                  onBlur={() => setFocus({ ...focus, contact: false })}
                  className="w-full px-3 pt-4 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b4853e] text-sm"
                  required
                />
              </div>

              {/* Email */}
              <div className="relative w-full">
                <label
                  className={`absolute left-3 transition-all duration-200
                    ${isFocused("email", values.email) ? "text-[12px] -top-2 text-[#b4853e] bg-white px-1" : "text-[13px] top-3 text-gray-400"} pointer-events-none`}
                >
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={values.email || ""}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  onFocus={() => setFocus({ ...focus, email: true })}
                  onBlur={() => setFocus({ ...focus, email: false })}
                  className="w-full px-3 pt-4 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b4853e] text-sm"
                />
              </div>

              {/* Address Line 1 */}
              <div className="relative w-full">
                <label
                  className={`absolute left-3 transition-all duration-200
                    ${isFocused("address1", values.address1) ? "text-[12px] -top-2 text-[#b4853e] bg-white px-1" : "text-[13px] top-3 text-gray-400"} pointer-events-none`}
                >
                  Address Line 1 *
                </label>
                <input
                  type="text"
                  value={values.address1 || ""}
                  onChange={(e) => handleInputChange("address1", e.target.value)}
                  onFocus={() => setFocus({ ...focus, address1: true })}
                  onBlur={() => setFocus({ ...focus, address1: false })}
                  className="w-full px-3 pt-4 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b4853e] text-sm"
                  required
                />
              </div>

              {/* Address Line 2 */}
              <div className="relative w-full">
                <label
                  className={`absolute left-3 transition-all duration-200
                    ${isFocused("address2", values.address2) ? "text-[12px] -top-2 text-[#b4853e] bg-white px-1" : "text-[13px] top-3 text-gray-400"} pointer-events-none`}
                >
                  Address Line 2 (Optional)
                </label>
                <input
                  type="text"
                  value={values.address2 || ""}
                  onChange={(e) => handleInputChange("address2", e.target.value)}
                  onFocus={() => setFocus({ ...focus, address2: true })}
                  onBlur={() => setFocus({ ...focus, address2: false })}
                  className="w-full px-3 pt-4 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b4853e] text-sm"
                />
              </div>

              {/* Landmark */}
              <div className="relative w-full">
                <label
                  className={`absolute left-3 transition-all duration-200
                    ${isFocused("landmark", values.landmark) ? "text-[12px] -top-2 text-[#b4853e] bg-white px-1" : "text-[13px] top-3 text-gray-400"} pointer-events-none`}
                >
                  Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={values.landmark || ""}
                  onChange={(e) => handleInputChange("landmark", e.target.value)}
                  onFocus={() => setFocus({ ...focus, landmark: true })}
                  onBlur={() => setFocus({ ...focus, landmark: false })}
                  className="w-full px-3 pt-4 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b4853e] text-sm"
                />
              </div>

              {/* City */}
              <div className="relative w-full">
                <label
                  className={`absolute left-3 transition-all duration-200
                    ${isFocused("city", values.city) ? "text-[12px] -top-2 text-[#b4853e] bg-white px-1" : "text-[13px] top-3 text-gray-400"} pointer-events-none`}
                >
                  City *
                </label>
                <input
                  type="text"
                  value={values.city || ""}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  onFocus={() => setFocus({ ...focus, city: true })}
                  onBlur={() => setFocus({ ...focus, city: false })}
                  className="w-full px-3 pt-4 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b4853e] text-sm"
                  required
                />
              </div>

              {/* Pin Code */}
              <div className="relative w-full">
                <label
                  className={`absolute left-3 transition-all duration-200
                    ${isFocused("pincode", values.pincode) ? "text-[12px] -top-2 text-[#b4853e] bg-white px-1" : "text-[13px] top-3 text-gray-400"} pointer-events-none`}
                >
                  Pin Code *
                </label>
                <input
                  type="text"
                  value={values.pincode || ""}
                  onChange={(e) => handleInputChange("pincode", e.target.value)}
                  onFocus={() => setFocus({ ...focus, pincode: true })}
                  onBlur={() => setFocus({ ...focus, pincode: false })}
                  className="w-full px-3 pt-4 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b4853e] text-sm"
                  required
                />
              </div>

              {/* State */}
              <div className="relative w-full">
                <label
                  className={`absolute left-3 transition-all duration-200
                    ${isFocused("state", values.state) ? "text-[12px] -top-2 text-[#b4853e] bg-white px-1" : "text-[13px] top-3 text-gray-400"} pointer-events-none`}
                >
                  State *
                </label>
                <select
                  value={values.state || ""}
                  onChange={(e) => handleInputChange("state", e.target.value)}
                  onFocus={() => setFocus({ ...focus, state: true })}
                  onBlur={() => setFocus({ ...focus, state: false })}
                  className="w-full px-3 pt-4 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b4853e] text-sm bg-white appearance-none"
                  required
                >
                  <option value="" disabled hidden>
                    Select State
                  </option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#b4853e] text-white rounded-md hover:bg-[#b4853e]/90 transition-colors"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}