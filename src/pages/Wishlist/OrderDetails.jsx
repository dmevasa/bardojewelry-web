import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editorder, getorder } from "../../Redux/Slice/order";
import { craetereview } from "../../Redux/Slice/review";
import { useParams, useNavigate } from "react-router-dom";

function OrderDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const orders = useSelector((state) => state.order.getorder.orders) || [];
  const order = orders.find((o) => o.OrderId === id) || {};

  useEffect(() => {
    if (!order.OrderId) {
      dispatch(getorder());
    }
  }, [dispatch, order.OrderId]);

  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState({ orderId: "", productId: "" });
  const [rating, setRating] = useState(1);
  const [title, setTitle] = useState("");
  const [showTimelineModal, setShowTimelineModal] = useState(false);

  const handleReviewSubmit = () => {
    dispatch(
      craetereview({
        productId: selectedReview.productId,
        orderId: selectedReview.orderId,
        rating,
        title,
      })
    );
    setShowReviewModal(false);
    setRating(1);
    setTitle("");
  };

  const getCurrentStatus = (timeline) => {
    const cancelled = timeline.find((t) => t.title === "Cancelled");
    const returned = timeline.find((t) => t.title === "Returned and Refunded");
    if (cancelled?.status === "completed") return "Cancelled";
    if (returned?.status === "completed") return "Returned and Refunded";
    for (let i = timeline.length - 1; i >= 0; i--) {
      if (
        timeline[i].title !== "Cancelled" &&
        timeline[i].title !== "Returned and Refunded" &&
        timeline[i].status === "completed"
      ) {
        return timeline[i].title;
      }
    }
    return "Pending";
  };

  const getStatusColor = (status) => {
    if (status === "Delivered") return "bg-green-100 text-green-600";
    if (status === "Cancelled") return "bg-red-100 text-red-600";
    if (status === "Returned and Refunded") return "bg-red-100 text-red-600";
    return "bg-blue-100 text-blue-600";
  };

  const canCancel = (status) => {
    return status !== "Delivered" && status !== "Cancelled" && status !== "Returned and Refunded";
  };

  // Filter timeline to show only up to "Delivered"
  const filterTimelineUpToDelivered = (timeline) => {
    const deliveredIndex = timeline.findIndex((t) => t.title === "Delivered" && t.status === "completed");
    if (deliveredIndex === -1) {
      // If "Delivered" is not found or not completed, show all completed statuses
      return timeline.filter((t) => t.status === "completed");
    }
    // Show all statuses up to and including "Delivered"
    return timeline.slice(0, deliveredIndex + 1);
  };

  const currentStatus = getCurrentStatus(order.statusTimeline || []);
  const placeholderImage = "https://via.placeholder.com/100";

  if (!order.OrderId) {
    return <div className="text-center py-10">Loading order details...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center border-b border-gray-200 pb-4">
        <button onClick={() => navigate("/orders")} className="text-blue-600 hover:text-blue-800 mr-4">
          ← Back to Orders
        </button>
        <h2 className="text-[22px] text-gray-900">Order Details</h2>
      </div>

      <div className="bg-white border border-gray-200 p-4">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex">
              <p className="text-[14px] text-gray-400">Order No :</p>
              <span className="text-[14px] ml-1">{order.OrderId}</span>
            </div>
            <div className="flex mt-2">
              <p className="text-[14px] text-gray-400">Shipment No :</p>
              <span className="text-[14px] ml-1">{order.OrderId}</span>
            </div>
          </div>
          <span
            className={`inline-block rounded-sm text-[11px] px-[10px] py-[4px] ${getStatusColor(currentStatus)}`}
          >
            {currentStatus}
          </span>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Products in this Order</h3>
          {order.items.map((item, index) => (
            <div key={index} className="flex items-center space-x-4 border-b border-gray-200 pb-4">
              <img
                src={item.productimage || placeholderImage}
                alt="Product"
                className="w-24 h-32 object-cover"
              />
              <div className="flex-1">
                <p className="text-gray-900">{item.sku || "Product Name"}</p>
                <p className="text-[14px] text-gray-900">₹{item.price}</p>
              </div>
              {currentStatus === "Delivered" && (
                <button
                  onClick={() => {
                    setSelectedReview({
                      orderId: order.OrderId,
                      productId: item.productId,
                    });
                    setShowReviewModal(true);
                  }}
                  className="text-green-600 text-sm hover:text-green-800"
                >
                  Review Product
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-gray-200 pt-4">
          <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>
          <div className="space-y-2 text-[14px] text-gray-600">
            <div className="flex justify-between">
              <span>Order Created</span>
              <span>{new Date(order.orderDate).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Total MRP</span>
              <span>₹{order.subtotal + order.shippingFee}</span>
            </div>
            <div className="flex justify-between">
              <span>Discount</span>
              <span className="text-green-600">₹{order.couponDiscount}</span>
            </div>
            <div className="flex justify-between">
              <span>Offer Discount</span>
              <span className="text-green-600">₹{order.offerDiscount}</span>
            </div>
            <div className="flex justify-between">
              <span>COD Charge</span>
              <span>₹55</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900">
              <span>Total</span>
              <span>₹{order.totalAmount + (order.paymentMethod === "COD" ? 55 : 0)}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-between">
          <button
            onClick={() => setShowTimelineModal(true)}
            className="text-blue-600 text-sm hover:text-blue-800"
          >
            View Timeline
          </button>
          {canCancel(currentStatus) && (
            <button
              onClick={() => {
                dispatch(editorder({ OrderId: order.OrderId, status: "Cancelled" }));
                navigate("/orders");
              }}
              className="text-red-600 text-sm hover:text-red-800"
            >
              Cancel Order
            </button>
          )}
        </div>
      </div>

      {showReviewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-[#f8f8f6] p-6 rounded-lg w-96 shadow-lg border border-gray-200">
            <h3 className="text-lg font-bold mb-4 text-gray-900">Write Your Review</h3>
            <label className="block mb-2 text-sm text-gray-600">Rating:</label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="border border-gray-300 p-2 w-full mb-4 rounded-md bg-white text-gray-900"
            >
              <option value={1}>1 - Poor</option>
              <option value={2}>2 - Fair</option>
              <option value={3}>3 - Good</option>
              <option value={4}>4 - Very Good</option>
              <option value={5}>5 - Excellent</option>
            </select>
            <label className="block mb-2 text-sm text-gray-600">Review Title:</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-gray-300 p-2 w-full mb-4 rounded-md bg-white text-gray-900"
              placeholder="Enter a title for your review"
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowReviewModal(false)}
                className="text-gray-600 px-4 py-2 rounded-md hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleReviewSubmit}
                className="text-[#b4853e] px-4 py-2 rounded-md hover:bg-[#b4853e]/10"
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}

      {showTimelineModal && (
        <div className="fixed inset-0 bg-black/60 bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-[#f8f8f6] p-6 rounded-lg w-96 shadow-lg border border-gray-200 max-h-[80vh] overflow-y-auto">
            <h3 className="text-lg font-bold mb-4 text-gray-900">Order Status Timeline</h3>
            <div className="relative border-l border-gray-300 ml-4">
              {filterTimelineUpToDelivered(order.statusTimeline || []).map((step, index) => (
                <div key={index} className="mb-4 ml-6">
                  <div className="absolute w-3 h-3 bg-gray-300 rounded-full -left-1.5 border border-white"></div>
                  {step.status === "completed" && (
                    <div className="absolute w-3 h-3 bg-[#b4853e] rounded-full -left-1.5 border border-white"></div>
                  )}
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900">{step.title}</span>
                    <span className="text-sm text-gray-500 capitalize">{step.status}</span>
                    {step.timestamp && (
                      <span className="text-sm text-gray-400">
                        {new Date(step.timestamp).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-4">
              <button
                onClick={() => setShowTimelineModal(false)}
                className="text-[#b4853e] px-4 py-2 rounded-md hover:bg-[#b4853e]/10"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderDetails;