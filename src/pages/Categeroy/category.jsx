import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getfilterproduct } from '../../Redux/Slice/product';
import { createcart } from '../../Redux/Slice/cart';
import { createwishlist, removewishlist, getwishlist, clearwishlist } from '../../Redux/Slice/wishlist';
import { BadgePercent, Heart, Star, SlidersHorizontal, Filter } from 'lucide-react';
import Cart from '../../assets/icons/Cart';
import Cookies from 'js-cookie';
import { createPortal } from 'react-dom';
// import SignIn from '../pages/auth/signIn/SignIn';
import { useNavigate } from 'react-router-dom';
import SignIn from '../auth/signIn/SignIn';

const StarRating = ({ rating, totalStars = 5, size = 14 }) => {
  const stars = [];
  for (let i = 1; i <= totalStars; i++) {
    const isFilled = i <= Math.floor(rating);
    const isHalf = i === Math.ceil(rating) && rating % 1 >= 0.5;
    stars.push(
      <Star
        key={i}
        size={size}
        className={
          isFilled
            ? 'text-yellow-400 fill-yellow-400'
            : isHalf
            ? 'text-yellow-400'
            : 'text-gray-300'
        }
        style={isHalf ? { clipPath: 'inset(0 50% 0 0)' } : {}}
      />
    );
  }
  return (
    <div className="flex items-center gap-1">
      {stars}
      <span className="text-xs text-gray-500 ml-1">({rating.toFixed(1)})</span>
    </div>
  );
};

const SVGHaert = ({ className, filled }) => (
  <Heart className={className} fill={filled ? 'red' : 'none'} />
);

const DynamicProductFilter = ({ Category }) => {
  console.log(Category , "category");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    getfilterproduct: products = [],
    loading,
    totalProducts,
    currentPage: apiCurrentPage,
    totalPages: apiTotalPages,
    availableFilters = [],
    priceRange: apiPriceRange,
  } = useSelector((state) => state.product);
  
  const wishlist = useSelector((state) => state.wishlist?.wishlist?.wishlist || []);

  console.log(products , "getfilterproduct")

  const [sortBy, setSortBy] = useState('latest');
  const [page, setPage] = useState(1);
  const [selectedFilters, setSelectedFilters] = useState({});
  const [priceFilter, setPriceFilter] = useState({ min: '', max: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [isDragging, setIsDragging] = useState(null);
  const sliderRef = useRef(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [likedProducts, setLikedProducts] = useState({});

  const token = Cookies.get('accesstoken');
  const minPrice = apiPriceRange?.min || 0;
  const maxPrice = apiPriceRange?.max || 1799;

  // Update liked state for products
  const updateLikedStates = useCallback(() => {
    if (!token || !Array.isArray(wishlist)) return;
    const updatedLiked = {};
    products.forEach((product) => {
      const isLiked = wishlist.some((wl) =>
        wl?.product?.some((p) => p?.productid === product._id)
      );
      updatedLiked[product._id] = isLiked;
    });
    setLikedProducts(updatedLiked);
  }, [token, wishlist, products]);

  useEffect(() => {
    updateLikedStates();
  }, [updateLikedStates]);

  // Fetch wishlist and clear on logout
  useEffect(() => {
    if (!token) {
      setLikedProducts({});
      dispatch(clearwishlist());
    } else {
      dispatch(getwishlist());
    }
  }, [token, dispatch]);

  // Handle heart click for wishlist
  const handleHeartClick = (e, productId) => {
    e.stopPropagation();
    if (!token) {
      setShowSignIn(true);
      return;
    }

    if (likedProducts[productId]) {
      dispatch(removewishlist(productId));
      setLikedProducts((prev) => ({ ...prev, [productId]: false }));
    } else {
      dispatch(createwishlist(productId));
      setLikedProducts((prev) => ({ ...prev, [productId]: true }));
    }
  };

  // Handle cart click
  const handleCart = (e, productId) => {
    e.stopPropagation();
    if (!token) {
      setShowSignIn(true);
      return;
    }
    if (productId) dispatch(createcart({ productId }));
  };

  // Handle sign-in modal close
  const handleSignInClose = () => {
    setShowSignIn(false);
    const token = Cookies.get('accesstoken');
    if (token) dispatch(getwishlist());
  };

  // Navigate to product page
  const goToProduct = (product) => {
    if (product?._id && product?.categoryslug) {
      navigate(`/checkout/${product._id}`);
    }
  };

  // Build query string
  const buildQueryString = () => {
    const params = new URLSearchParams();
    params.append('page', page);
    params.append('limit', 9);
    params.append('sort', sortBy);

    if (Category && Category !== 'all') {
      params.append('category', Category);
    }

    if (searchQuery) {
      params.append('search', searchQuery);
    }

    if (priceFilter.min) {
      params.append('minPrice', priceFilter.min);
    }

    if (priceFilter.max) {
      params.append('maxPrice', priceFilter.max);
    }

    Object.keys(selectedFilters).forEach((filterSlug) => {
      const values = selectedFilters[filterSlug];
      if (values && values.length > 0) {
        values.forEach((value) => {
          params.append(`filter_${filterSlug}`, value);
        });
      }
    });

    return params.toString();
  };

  // Fetch products when filters change
  useEffect(() => {
    const queryString = buildQueryString();
    dispatch(getfilterproduct(queryString));
  }, [selectedFilters, Category, searchQuery, sortBy, page, priceFilter, dispatch]);

  // Reset filters when category changes
  useEffect(() => {
    setSortBy('latest');
    setPage(1);
    setSelectedFilters({});
    setPriceFilter({ min: '', max: '' });
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [Category]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  // Handle dynamic filter selection
  const handleFilterChange = (filterSlug, optionSlug) => {
    setSelectedFilters((prev) => {
      const current = prev[filterSlug] || [];
      const isSelected = current.includes(optionSlug);

      if (isSelected) {
        const updated = current.filter((item) => item !== optionSlug);
        if (updated.length === 0) {
          const { [filterSlug]: removed, ...rest } = prev;
          return rest;
        }
        return { ...prev, [filterSlug]: updated };
      } else {
        return { ...prev, [filterSlug]: [...current, optionSlug] };
      }
    });
    setPage(1);
  };

  // Reset filters
  const resetFilters = () => {
    setSelectedFilters({});
    setPriceFilter({ min: '', max: '' });
    setSearchQuery('');
    setPage(1);
  };

  // Price slider handlers
  const getPercentage = (value) => ((value - minPrice) / (maxPrice - minPrice)) * 100;

  const handleMouseDown = (index) => (e) => {
    e.preventDefault();
    setIsDragging(index);
  };

  const handleMouseMove = useCallback(
    (e) => {
      if (isDragging === null || !sliderRef.current) return;

      const rect = sliderRef.current.getBoundingClientRect();
      const percentage = Math.min(Math.max(0, (e.clientX - rect.left) / rect.width), 1);
      const newValue = Math.round(minPrice + percentage * (maxPrice - minPrice));

      setPriceFilter((prev) => {
        const newRange = { ...prev };
        if (isDragging === 0) {
          newRange.min = newValue;
          if (newValue > (prev.max || maxPrice)) {
            newRange.max = newValue;
          }
        } else {
          newRange.max = newValue;
          if (newValue < (prev.min || minPrice)) {
            newRange.min = newValue;
          }
        }
        return newRange;
      });
    },
    [isDragging, minPrice, maxPrice]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(null);
  }, []);

  useEffect(() => {
    if (isDragging !== null) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Filter products with stock > 0
  const filteredProducts = useMemo(() => {
    return products.filter((product) => product.stock > 0);
  }, [products]);

  const FilterSidebar = () => (
    <div className="bg-white rounded-lg p-4 h-full overflow-y-auto">
      <h2 className="font-bold text-lg mb-4 border-b border-gray-300 pb-2 text-[16px]">
        Filters
      </h2>

      {/* Price Range Filter */}
      <h3 className="text-base font-medium text-gray-900 mb-4">Price</h3>
      <div className="py-2 mb-6">
        <div className="relative px-2">
          <div ref={sliderRef} className="relative h-2 bg-gray-200 rounded-lg cursor-pointer">
            <div
              className="absolute h-2 bg-amber-600 rounded-lg"
              style={{
                left: `${getPercentage(priceFilter.min || minPrice)}%`,
                right: `${100 - getPercentage(priceFilter.max || maxPrice)}%`,
              }}
            />
            <div
              className="absolute w-2.5 h-5 bg-white border border-amber-600 cursor-pointer transform -translate-x-1/2 -translate-y-1/2 shadow-md hover:shadow-lg transition-shadow"
              style={{
                left: `${getPercentage(priceFilter.min || minPrice)}%`,
                top: '50%',
              }}
              onMouseDown={handleMouseDown(0)}
            />
            <div
              className="absolute w-2.5 h-5 bg-white border border-amber-600 cursor-pointer transform -translate-x-1/2 -translate-y-1/2 shadow-md hover:shadow-lg transition-shadow"
              style={{
                left: `${getPercentage(priceFilter.max || maxPrice)}%`,
                top: '50%',
              }}
              onMouseDown={handleMouseDown(1)}
            />
          </div>
          <div className="flex justify-between mt-3">
            <span className="text-sm font-medium text-gray-700">
              ₹{(priceFilter.min || minPrice).toLocaleString()}
            </span>
            <span className="text-sm font-medium text-gray-700">
              ₹{(priceFilter.max || maxPrice).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Filters */}
      {availableFilters.map((filter) => (
        <div key={filter.filterslug} className="mb-6">
          <h3 className="mb-2 text-[14px] font-medium">{filter.filtername}</h3>
          {filter.options?.map((option) => (
            <label
              key={option.filteropetionslug}
              className="flex items-center gap-2 mb-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedFilters[filter.filterslug]?.includes(option.filteropetionslug) || false}
                onChange={() => handleFilterChange(filter.filterslug, option.filteropetionslug)}
                className="accent-black"
              />
              <span className="text-[14px]">{option.filteropetionname}</span>
            </label>
          ))}
        </div>
      ))}

      <button
        onClick={resetFilters}
        className="w-full py-2 mt-2 text-sm bg-gray-200 rounded hover:bg-gray-300"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="flex w-[95%] mx-auto py-8 gap-6">
      {/* Desktop Sidebar */}
      <aside className="w-1/5 h-screen sticky top-0 hidden lg:block">
        <FilterSidebar />
      </aside>

      {/* Main Content */}
      <main className="lg:w-3/4 w-full">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800 capitalize">{Category || 'All Products'}</h2>
          <div className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
              className="bg-transparent text-sm outline-none cursor-pointer"
            >
              <option value="latest">Latest</option>
              <option value="price-low-high">Price Low To High</option>
              <option value="price-high-low">Price High To Low</option>
              <option value="discount">Discount</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-sm overflow-hidden relative group hover:transition duration-300 cursor-pointer"
                onClick={() => goToProduct(product)}
              >
                <div className="relative">
                  <img
                    src={product.productimage?.[0] || '/placeholder.png'}
                    alt={product.tital}
                    className="w-full h-64 md:h-80 object-cover transition-transform duration-300"
                    onError={(e) => (e.target.style.display = 'none')}
                  />

                  <div
                    className={`absolute top-3 right-3 transition-opacity duration-300 ${
                      likedProducts[product._id] ? '' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <button
                      onClick={(e) => handleHeartClick(e, product._id)}
                      className="bg-white rounded-full p-2 shadow hover:scale-110 transition"
                    >
                      <SVGHaert
                        className={`w-5 h-5 transition-colors ${
                          likedProducts[product._id]
                            ? 'text-red-500 fill-red-500'
                            : 'text-gray-600'
                        }`}
                        filled={likedProducts[product._id]}
                      />
                    </button>
                  </div>

                  <div
                    onClick={(e) => handleCart(e, product._id)}
                    className="absolute left-0 right-0 bottom-0 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <div className="w-full bg-white text-gray-800 px-4 py-2 text-sm rounded-none">
                      <div className="p-2 border border-gray-300 rounded-[1px] flex items-center justify-center gap-2">
                        <Cart className="w-4 h-4 text-gray-600" />
                        <span>Add To Cart</span>
                      </div>
                    </div>
                  </div>

                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.specialdeal && (
                      <div className="px-3 py-1 text-xs font-medium text-white bg-teal-500 shadow-md">
                        Special Deal
                      </div>
                    )}
                    {product.trending && (
                      <div className="px-3 py-1 text-xs font-medium text-white bg-[#533d99] shadow-md">
                        Trending
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-3">
                  <h3 className="text-sm md:text-base font-medium line-clamp-2 truncate">
                    {product.tital || 'Untitled Product'}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm md:text-base font-semibold">
                      ₹{product.price || 0}
                    </span>
                    {product.originalprice > product.price && (
                      <>
                        <span className="text-xs line-through text-gray-400">
                          ₹{product.originalprice}
                        </span>
                        <span className="text-xs md:text-sm text-orange-600">
                          ({product.discount}% OFF)
                        </span>
                      </>
                    )}
                  </div>

                  {product.averageRating > 0 && (
                    <div className="mt-2">
                      <StarRating rating={product.averageRating} />
                    </div>
                  )}

                  {product.offers && (
                    <div className="w-full overflow-hidden bg-[#f7f2eb] rounded-md px-2 py-1 mt-2">
                      <div className="marquee flex animate-marquee">
                        {[...Array(2)].map((_, i) => (
                          <div className="marquee-content flex" key={i}>
                            <span className="flex items-center gap-2 mr-10 whitespace-nowrap">
                              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#b87a2c] text-white flex-shrink-0">
                                <BadgePercent size={12} strokeWidth={2} />
                              </span>
                              <span>{product.offers.description || product.offers}</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No products found.</p>
        )}

        {/* Pagination */}
        {apiTotalPages > 1 && (
          <div className="flex justify-center mt-6 gap-2 items-center">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className={`px-3 py-1 rounded text-[20px] ${
                page === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'
              }`}
            >
              ←
            </button>
            {Array.from({ length: apiTotalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 border border-gray-400 rounded ${
                  page === i + 1 ? 'bg-[#b4853e] text-white border-none' : 'hover:bg-gray-100'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, apiTotalPages))}
              disabled={page === apiTotalPages}
              className={`px-3 py-1 rounded text-[20px] ${
                page === apiTotalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'
              }`}
            >
              →
            </button>
          </div>
        )}

        {/* Mobile Filter/Sort Bar */}
        <div className="sticky bottom-0 flex justify-between items-center px-6 py-4 border-t border-gray-200 bg-white lg:hidden">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 text-gray-700 hover:text-black"
          >
            <Filter className="w-5 h-5" />
            <span className="font-medium">Filter</span>
          </button>
          <div className="relative">
            <button
              onClick={() => setIsSortOpen((prev) => !prev)}
              className="flex items-center gap-2 text-gray-700 hover:text-black"
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="font-medium">Sort By</span>
            </button>
            {isSortOpen && (
              <div className="fixed inset-0 z-50 flex items-end bg-black/40">
                <div className="w-full bg-white rounded-t-2xl shadow-lg p-4 animate-slideUp">
                  <div className="flex justify-between items-center border-b pb-2 mb-4">
                    <h2 className="text-lg font-semibold">Sort by</h2>
                    <button
                      onClick={() => setIsSortOpen(false)}
                      className="text-gray-500 hover:text-black"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: 'Latest', value: 'latest' },
                      { label: 'Price Low To High', value: 'price-low-high' },
                      { label: 'Price High To Low', value: 'price-high-low' },
                      { label: 'Discount', value: 'discount' },
                      { label: 'Rating', value: 'rating' },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="sort"
                          value={option.value}
                          checked={sortBy === option.value}
                          onChange={(e) => {
                            setSortBy(e.target.value);
                            setIsSortOpen(false);
                            setPage(1);
                          }}
                          className="accent-black"
                        />
                        <span
                          className={`text-sm ${
                            sortBy === option.value ? 'font-medium text-amber-600' : 'text-gray-700'
                          }`}
                        >
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Filter Sidebar */}
        {isFilterOpen && (
          <div className="fixed inset-0 z-30 flex">
            <div
              className="absolute inset-0 bg-opacity-50"
              onClick={() => setIsFilterOpen(false)}
            ></div>
            <div className="relative bg-white w-72 h-full shadow-lg animate-slideRight overflow-y-auto">
              <div className="flex justify-between items-center px-4 py-3 border-b border-gray-300 text-[16px] sticky top-0 bg-white z-10">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="text-gray-600 hover:text-black"
                >
                  ✕
                </button>
              </div>
              <div className="p-4">
                <FilterSidebar />
              </div>
            </div>
          </div>
        )}

        {/* Sign In Modal */}
        {showSignIn &&
          createPortal(
            <SignIn open={showSignIn} onClose={handleSignInClose} />,
            document.body
          )}
      </main>

      <style jsx>{`
        .marquee {
          overflow: hidden;
        }
        .marquee-content {
          display: flex;
          align-items: center;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 20s linear infinite;
        }
        .marquee:hover .animate-marquee {
          animation-play-state: paused;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-slideRight {
          animation: slideRight 0.3s ease forwards;
        }
        @keyframes slideRight {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease forwards;
        }
        @keyframes slideUp {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default DynamicProductFilter;