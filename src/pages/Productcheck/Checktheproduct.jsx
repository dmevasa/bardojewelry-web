import { BadgePercent, ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import CheckBadgeIcon from "../../assets/icons/CheckBadgeIcon";
import SettingsCogIcon from "../../assets/icons/Persentage";
import SocialIcon from "../../assets/icons/Socialicone";
import { ListIcon, CubeIcon, ShieldIcon, StarredDocIcon } from "../../assets/icons/Detailsicons";
import ArrowIcon from "../../assets/icons/Rightsidearrowreview";
import { useNavigate, useParams } from "react-router-dom";
import { productgetbyid } from "../../Redux/Slice/product";
import { useDispatch, useSelector } from "react-redux";
import { getreview } from "../../Redux/Slice/review";
import { createwishlist, removewishlist, getwishlist } from "../../Redux/Slice/wishlist";
import Cookies from "js-cookie";
import { createPortal } from "react-dom";
import SignIn from "../auth/signIn/SignIn";
import { createcart } from "../../Redux/Slice/cart";

// Icon components (unchanged)
const FileIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const MinusIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
  </svg>
);

const PlusIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

const PhoneIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l-1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const Heart = ({ className, filled }) => (
  <svg className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const Arrow = ({ className, direction = "right" }) => {
  const paths = {
    up: "M5 15l7-7 7 7",
    down: "M19 9l-7 7-7-7",
    left: "M15 19l-7-7 7-7",
    right: "M9 5l7 7-7 7",
  };

  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={paths[direction]} />
    </svg>
  );
};

const ShareNetworkIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
  </svg>
);

const CloseIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// Share Modal Component (unchanged)
const ShareModal = ({ isOpen, onClose, productSlug }) => {
  const [copied, setCopied] = useState(false);
  const productUrl = `https://bradojewellery.com/p/${productSlug}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(productUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    {
      name: "WhatsApp",
      color: "bg-green-500",
      icon: <SocialIcon type="whatsapp" className="w-6 h-6" />,
      url: `https://wa.me/?text=${encodeURIComponent(`Check out this beautiful jewelry: ${productUrl}`)}`,
    },
    {
      name: "Facebook",
      color: "bg-blue-600",
      icon: <SocialIcon type="facebook" className="w-6 h-6" />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}`,
    },
    {
      name: "Twitter",
      color: "bg-blue-400",
      icon: <SocialIcon type="twitter" className="w-6 h-6" />,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(productUrl)}&text=${encodeURIComponent('Check out this beautiful jewelry!')}`,
    },
    {
      name: "Pinterest",
      color: "bg-red-600",
      icon: <SocialIcon type="pinterest" className="w-6 h-6" />,
      url: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(productUrl)}&description=${encodeURIComponent('Beautiful Brado Jewelry')}`,
    },
    {
      name: "LinkedIn",
      color: "bg-blue-700",
      icon: <SocialIcon type="linkedin" className="w-6 h-6" />,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(productUrl)}`,
    },
  ];

  const handleSocialShare = (url) => {
    window.open(url, '_blank', 'width=600,height=400');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 w-full md:w-[40%] mx-4 rounded-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-[16px] text-gray-900">Share Product</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-5 gap-4 mb-6">
          {shareOptions.map((option) => (
            <div key={option.name} className="flex flex-col items-center">
              <button
                onClick={() => handleSocialShare(option.url)}
                className={`w-12 h-12 ${option.color} text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform mb-2`}
              >
                {option.icon}
              </button>
              <span className="text-xs text-gray-600 text-center">{option.name}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-2 border border-gray-200">
          <input
            type="text"
            value={productUrl}
            readOnly
            className="flex-1 px-4 py-3 text-sm"
          />
          <button
            onClick={copyToClipboard}
            className={`px-7 py-2 font-medium transition-colors text-[12px] border-7 rounded-lg ${
              copied
                ? 'bg-[#b4853e] text-white'
                : 'bg-[#b4853e] text-white hover:bg-[#a67535]'
            }`}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default function ShowProduct() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const getproductbyid = useSelector((state) => state.product.productgetbyid);
  const productData = Array.isArray(getproductbyid) && getproductbyid.length > 0 ? getproductbyid[0] : null;
  const productreview = useSelector((state) => state.review.review.review || []);
  const wishlist = useSelector((state) => state.wishlist.wishlist?.wishlist || []);

  const [quantity, setQuantity] = useState(1);
  const [expandedSections, setExpandedSections] = useState({
    specifications: false,
    refundPolicy: false,
    careInstructions: false,
  });
  const [currentImage, setCurrentImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [showShareModal, setShowShareModal] = useState(false);
  const [showreview, setshowreview] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [showPopover, setShowPopover] = useState(false);
  const [liked, setLiked] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);

  const containerRef = useRef(null);

  const reviewsPerPage = 3;
  const totalPages = Math.ceil(productreview.length / reviewsPerPage);
  const startIndex = currentPage * reviewsPerPage;
  const currentReviews = productreview.slice(startIndex, startIndex + reviewsPerPage);

  const product = {
    name: productData?.tital || "Quia et illo nisi ve",
    sku: productData?.sku || "Occaecat ipsa cum m",
    description: productData?.description || "Enim nemo porro Nam",
    specifications: productData?.specification?.reduce((acc, spec) => ({
      ...acc,
      [spec.key]: spec.value
    }), {}) || {},
    careInstructions: "Avoid Contact with Water, Perfumes and Cosmetics. Store in Zip-Lock Plastic pouches or Butter Paper after use. Do not store in Jewellery boxes or Velvet boxes.",
  };

  // Fetch product, reviews, and wishlist on mount
  useEffect(() => {
    if (id) {
      dispatch(productgetbyid(id));
      dispatch(getreview(id));
      dispatch(getwishlist());
    }
  }, [id, dispatch]);

  // Optimize wishlist state update
  const updateLikedState = useCallback(() => {
    if (!wishlist || !wishlist.length || !productData) return;
    const isLiked = wishlist.some((wl) =>
      wl.product.some((p) => p.productid === productData._id)
    );
    setLiked((prev) => (prev !== isLiked ? isLiked : prev));
  }, [wishlist, productData]);

  useEffect(() => {
    updateLikedState();
  }, [updateLikedState]);

  // Handle cart addition with token check
  const handleaddtocart = (e) => {
    e.stopPropagation();
    const token = Cookies.get("accesstoken");

    if (!token) {
      setShowSignIn(true);
      return;
    }

    if (productData?._id) {
      dispatch(createcart({ productId: productData._id, quantity }));
    }
  };

  // Handle Buy Now with token check
  const handleBuyNow = (e) => {
    e.stopPropagation();
    const token = Cookies.get("accesstoken");

    if (!token) {
      setShowSignIn(true);
      return;
    }

    navigate("/shopping_cart");
  };

  // Handle wishlist toggle
  const handleHeartClick = (e) => {
    e.stopPropagation();
    const token = Cookies.get("accesstoken");

    if (!token) {
      setShowSignIn(true);
      return;
    }

    if (liked) {
      dispatch(removewishlist(productData._id));
      setLiked(false);
    } else {
      dispatch(createwishlist(productData._id));
      setLiked(true);
    }
  };

  // Handle sign-in modal close
  const handleSignInClose = () => {
    setShowSignIn(false);
    const token = Cookies.get("accesstoken");
    if (token) {
      dispatch(getwishlist());
    }
  };

  // Handle quantity change
  const handleQuantityChange = (type) => {
    if (type === "increase") {
      setQuantity((prev) => prev + 1);
    } else if (type === "decrease" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  // Handle image zoom
  const handleZoomToggle = () => {
    setIsZoomed(!isZoomed);
  };

  const handleMouseMove = (e) => {
    if (!isZoomed || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setZoomPosition({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  // Handle image navigation
  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % (productData?.productimage?.length || 1));
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + (productData?.productimage?.length || 1)) % (productData?.productimage?.length || 1));
  };

  // Handle review pagination
  const handlePrev = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  // Toggle collapsible sections
  const toggleSection = (section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  // Calculate total price
  const total = productData?.price ? productData.price * quantity : 0;

  // Calculate average rating
  const averageRating = productreview.length > 0
    ? (productreview.reduce((sum, review) => sum + review.rating, 0) / productreview.length).toFixed(1)
    : 0;

    console.log(productData , "detailproduct")

  return (
    <div className="min-h-screen bg-white">
      {/* Share Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        productSlug={productData?.slug || "product"}
      />

      {/* Breadcrumb */}
      <nav className="text-sm text-[#696661] bg-white border-b border-gray-200 mb-6 w-full">
        <div className="w-[90%] mx-auto flex items-center py-4">
          <span className="text-[#696661] hover:text-[#b4853e] cursor-pointer transition-colors">Home</span>
          <span className="mx-2 text-[#696661]">
            <Arrow direction="up" className="w-4 h-4 rotate-90" />
          </span>
          <span className="text-[#696661] truncate">{productData?.slug}</span>
        </div>
      </nav>

      <div className="max-w-7xl w-[90%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4 relative">
            {/* Badge */}
            {productData?.specialdeal && (
              <div className="absolute top-4 left-4 z-20">
                <span className="bg-blue-500 text-white px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-1">
                  🔥 Special Deal
                </span>
              </div>
            )}

            {/* Main Image */}
            <div
              ref={containerRef}
              className="aspect-square bg-gray-100 rounded-2xl overflow-hidden relative group"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setIsZoomed(false)}
            >
              <img
                src={productData?.productimage?.[currentImage] || "https://via.placeholder.com/500"}
                alt={`${product.name} - Image ${currentImage + 1}`}
                className="w-full h-full object-cover object-center transition-transform duration-300 ease-out"
                style={{
                  transform: isZoomed ? `scale(2.5)` : 'scale(1)',
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  cursor: isZoomed ? "zoom-out" : "zoom-in",
                }}
              />

              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-all opacity-0 group-hover:opacity-100"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-all opacity-0 group-hover:opacity-100"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Zoom Button */}
              <button
                onClick={handleZoomToggle}
                className="absolute bottom-4 right-4 z-10 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </button>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {productData?.productimage?.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                    currentImage === index
                      ? 'border-[#b4853e] shadow-lg scale-105'
                      : 'border-gray-200 hover:border-[#b4853e]'
                  }`}
                >
                  <img src={image} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-[#696661] mb-2 text-[12px]">SKU: {product.sku}</p>
              <h1 className="text-[22px] font-normal text-black mb-4 leading-tight">{product.name}</h1>

              {/* Rating */}
              {productreview.length > 0 && (
                <div className="flex items-center gap-2 mb-6 p-[5px]">
                  <div className="flex items-center border border-[#e6e6e6] px-[7px] text-[11px]">
                    <span className="text-black font-medium ml-1">{averageRating}</span>
                    <span className="text-[#b4853e] text-lg">★</span>
                    <span className="px-[5px] text-[#e6e6e6]">|</span>
                    <span className="text-[#696661] text-[12px]">{productreview.length} Review{productreview.length > 1 ? 's' : ''}</span>
                  </div>
                </div>
              )}

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[22px] font-medium text-black">₹{productData?.price || '841'}</span>
                <span className="text-[14px] text-[#696661] line-through">₹{productData?.originalprice || '970'}</span>
                <span className="text-[#b4853e] font-medium text-[16px]">({productData?.discount || '18'}% OFF)</span>
              </div>

              {/* Offers */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <BadgePercent size={18} strokeWidth={2} />
                  <span className="text-black font-medium">Offers</span>
                </div>

                <div className="space-y-3">
                  {productData?.specialdeal && (
                    <div className="bg-green-50 border border-green-200 rounded-sm w-[60%]">
                      <div className="flex items-center gap-2 mb-2 justify-between">
                        <div className="relative flex items-center bg-[#0e854d] text-white text-[13px] px-[17px] py-[4px] [clip-path:polygon(0_0,100%_0,calc(100%-10px)_100%,0_100%)]">
                          <CheckBadgeIcon size={15} className="mr-1" />
                          Special Deal
                        </div>
                        <a href="" className="mr-[10px]">
                          <ChevronRight className="text-green-600 w-4 h-4 mt-1 flex-shrink-0" />
                        </a>
                      </div>
                    </div>
                  )}

                  {productData?.offers && (
                    <div className="bg-orange-50 border border-orange-200 rounded-sm p-[5px] text-[14px] w-[40%]">
                      <div className="flex items-center gap-2 justify-between">
                        <div className="flex">
                          <span className="text-orange-600 mr-[10px]"><SettingsCogIcon /></span>
                          <span className="text-black font-medium">{productData.offers.description}</span>
                        </div>
                        <a href=""><ChevronRight className="text- w-4 h-4 mt-1 flex-shrink-0 " /></a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Quantity and Total */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <span className="text-[#696661] text-sm">Quantity:</span>
                  <div className="flex items-center border border-gray-300 overflow-hidden">
                    <button
                      onClick={() => handleQuantityChange("decrease")}
                      className="p-2 hover:bg-gray-50 transition-colors border-gray-300"
                    >
                      <MinusIcon className="w-4 h-4 text-[#9a9792]" />
                    </button>
                    <span className="px-1 py-1 bg-white min-w-[60px] text-center">{quantity}</span>
                    <button
                      onClick={() => handleQuantityChange("increase")}
                      className="p-2 hover:bg-gray-50 transition-colors border-gray-300"
                    >
                      <PlusIcon className="w-4 h-4 text-[#9a9792]" />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[#696661] text-[14px]">Total: </span>
                  <span className="text-[22px] font-medium text-black">₹{total}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-6">
                <button
                  className="flex-1 bg-[#b4853e] text-white py-3 px-6 font-medium hover:bg-[#a67535] transition-colors text-lg text-[14px]"
                  onClick={handleaddtocart}
                >
                  Add to Cart
                </button>
                <button
                  className="flex-1 bg-[#696661] text-white py-3 px-6 font-medium hover:bg-[#5a5651] transition-colors text-lg text-[14px]"
                  onClick={handleBuyNow}
                >
                  Buy Now
                </button>
              </div>

              {/* Secondary Actions */}
              <div className="flex justify-around items-center border-y border-gray-200 py-4 text-black relative">
                {/* Enquiry Button */}
                <div className="relative">
                  <button
                    onClick={() => setShowPopover(!showPopover)}
                    className="flex items-center gap-2 hover:text-[#b4853e] transition-colors"
                  >
                    <PhoneIcon className="w-6 h-6" />
                    <span className="text-sm font-medium">Enquiry</span>
                  </button>

                  {/* Popover */}
                  {showPopover && (
                    <div className="absolute top-full mt-2 left-0 w-64 text-sm bg-white rounded-lg shadow-xl z-10">
                      <div className="p-3 border-b border-gray-200 flex rounded-t-lg">
                        <PhoneIcon className="w-5 h-5 mr-[10px] mt-[5px]" />
                        <div>
                          <p className="text-[14px] text-[#696661]">call us</p>
                          <p>+91 3510321023</p>
                        </div>
                      </div>
                      <div className="p-3 border-gray-200 border-b flex rounded-t-lg">
                        <PhoneIcon className="w-5 h-5 mr-[10px] mt-[5px]" />
                        <div>
                          <p className="text-[14px] text-[#696661]">email us</p>
                          <p>dmevasa@gmail.com</p>
                        </div>
                      </div>
                      <div className="p-3 border-b border-gray-200 flex rounded-t-lg">
                        <PhoneIcon className="w-5 h-5 mr-[10px] mt-[5px]" />
                        <div>
                          <p className="text-[14px] text-[#696661]">Whatsapp us</p>
                          <p>+9109510321023</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <span className="text-gray-300">|</span>

                {/* Wishlist Button */}
                <button
                  className="flex items-center gap-2 hover:text-[#b4853e] transition-colors"
                  onClick={handleHeartClick}
                >
                  <Heart
                    className={`w-6 h-6 transition-colors ${liked ? "text-red-500" : "text-gray-600"}`}
                    filled={liked}
                  />
                  <span className="text-sm font-medium">Add to Wishlist</span>
                </button>

                <span className="text-gray-300">|</span>

                {/* Share Button */}
                <button
                  onClick={() => setShowShareModal(true)}
                  className="flex items-center gap-2 hover:text-[#b4853e] transition-colors"
                >
                  <ShareNetworkIcon className="w-6 h-6" />
                  <span className="text-sm font-medium">Share</span>
                </button>
              </div>
            </div>

            {/* Product Description */}
            <div className="pt-8">
              <h3 className="text-[16px] font-medium text-[#696661] mb-4 flex items-center gap-3">
                <FileIcon className="w-6 h-6 text-[#696661]" />
                Product Description
              </h3>
              <p className="text-[#696661] leading-relaxed text-base text-[14px]">{product.description}</p>
            </div>

            {/* Collapsible Sections */}
            {[
              { key: 'specifications', title: 'Product Specifications', icon: ListIcon, content: product.specifications },
              {
                key: 'refundPolicy',
                title: 'Refund and Return Policy',
                icon: CubeIcon,
                content: 'At Brado Jewellery, we strive to ensure your satisfaction with every purchase. If you are not completely satisfied with your order, please review our refund and return policy below. Refunds will be credited to your website/app wallet only after we receive and review your return parcel. Only full orders can be returned. Partial returns are not accepted. A box opening video is required to process returns. This helps us verify the condition of the items received.',
              },
              { key: 'careInstructions', title: 'Jewellery Care Instructions', icon: ShieldIcon, content: product.careInstructions },
            ].map(({ key, title, icon: Icon, content }) => (
              <div key={key} className="border-t border-gray-200 pt-8">
                <button
                  onClick={() => toggleSection(key)}
                  className="flex items-center justify-between w-full text-left hover:text-[#696661] transition-colors group"
                >
                  <h3 className="text-[16px] font-medium text-[#696661] flex items-center gap-3 transition-colors">
                    <Icon className="w-6 h-6 text-[#696661]" />
                    {title}
                  </h3>
                  <div className="text-[#696661] transition-colors">
                    {expandedSections[key] ? (
                      <MinusIcon className="w-5 h-5" />
                    ) : (
                      <PlusIcon className="w-5 h-5" />
                    )}
                  </div>
                </button>

                {expandedSections[key] && (
                  <div className="mt-6 animate-fadeIn">
                    {typeof content === 'object' ? (
                      <div className="space-y-4 rounded-xl p-6">
                        {Object.entries(content).map(([k, v]) => (
                          <div key={k} className="flex last:border-b-0">
                            <span className="w-1/3 text-[#696661] capitalize font-medium text-[14px]">
                              {k.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}:
                            </span>
                            <span className="w-2/3 text-black text-[14px]">{v}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-xl p-6">
                        <p className="text-[#696661] leading-relaxed">{content}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Rating & Reviews */}
            {productreview.length > 0 && (
              <div className="border-t border-gray-200 pt-8">
                <h3 className="text-[16px] font-medium text-[#696661] mb-6 flex items-center gap-3">
                  <StarredDocIcon size={20} />
                  Rating & Reviews
                </h3>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center">
                    <span className="text-black font-medium text-[16px] mr-1">{averageRating}</span>
                    <span className="text-[#b4853e] text-[18px] mr-3">★</span>
                    <span className="text-[#696661]">|</span>
                  </div>
                  <span className="text-[#696661]">{productreview.length} Ratings & Reviews</span>
                </div>

                {/* Dynamic Reviews (limited to 2 for preview) */}
                {productreview.slice(0, 2).map((review, index) => (
                  <div key={index} className="p-6 border-b border-gray-300">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#b4853e] rounded-full flex items-center justify-center text-white font-medium text-lg">
                        {review.username ? review.username[0].toUpperCase() : 'U'}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 justify-between">
                          <span className="text-black text-[15px]">{review.title}</span>
                          <div className="flex text-[#b4853e] text-[20px]">
                            {"★".repeat(review.rating)}
                          </div>
                        </div>
                        <p className="text-[#696661] text-[12px]">{review.description || "No description provided"}</p>
                        <p className="text-[#696661] text-[12px] mt-1">By {review.username || review.useremail}</p>
                        <p className="text-[#696661] text-[12px] mt-1">{new Date(review.reviewdate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* View All Reviews Button */}
                {productreview.length > 2 && (
                  <button className="p-10 flex text-[#b4853e]" onClick={() => setshowreview(true)}>
                    View all reviews <span><ArrowIcon size={17} color="#b4853e" className="ml-[10px] mt-[3px]" /></span>
                  </button>
                )}

                {/* Reviews Modal */}
                {showreview && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="bg-white rounded-lg p-6 relative w-[50%] h-[90vh] overflow-y-auto">
                      <h4 className="text-lg font-semibold mb-4">Rating and Review</h4>

                      {/* Dynamic Reviews in Modal */}
                      {currentReviews.map((review, index) => (
                        <div key={index} className="border-b border-gray-300 pb-5 mb-4">
                          <div className="flex items-center justify-between mt-3 mb-2">
                            <div className="flex text-[#b4853e] text-[20px]">
                              {"★".repeat(review.rating)}
                            </div>
                          </div>
                          <p className="text-[14px] mb-2 font-semibold">{review.title}</p>
                          <p className="text-[#696661] text-[12px] mb-2">{review.description || "No description provided"}</p>
                          <p className="text-[#696661] text-[12px] mb-2">By {review.username || review.useremail}</p>
                          <p className="text-[#696661] text-[12px]">{new Date(review.reviewdate).toLocaleDateString()}</p>
                        </div>
                      ))}

                      {/* Pagination Arrows */}
                      {totalPages > 1 && (
                        <div className="flex mt-4 justify-center">
                          <button
                            onClick={handlePrev}
                            className="p-2 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            <ArrowLeft size={20} />
                          </button>
                          <span className="self-center text-sm mx-10">
                            Page {currentPage + 1} of {totalPages}
                          </span>
                          <button
                            onClick={handleNext}
                            className="p-2 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            <ArrowRight size={20} />
                          </button>
                        </div>
                      )}

                      {/* Close button */}
                      <button
                        className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                        onClick={() => setshowreview(false)}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sign In Modal */}
      {showSignIn && createPortal(<SignIn open={showSignIn} onClose={handleSignInClose} />, document.body)}

      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}