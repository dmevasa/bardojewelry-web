import React, { useEffect, useState, useRef } from "react";
import Cookies from "js-cookie";
import SearchIcon from "../../../assets/icons/Searchicone";
import HeartIcon from "../../../assets/icons/Heart";
import CartIcon from "../../../assets/icons/Cart";
import UserIcon from "../../../assets/icons/Usericone";
import logo from "../../../assets/images/logo.png";
import { useNavigate } from "react-router-dom";
import SignIn from "../../../pages/auth/signIn/SignIn";
import { logout } from "../../../Redux/Slice/Auth";
import { useDispatch, useSelector } from "react-redux";
import { getcategory } from "../../../Redux/Slice/Category";
import { getproductfromcart } from "../../../Redux/Slice/cart";

function Header() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isform, setIsForm] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Ref for user menu container
  const userMenuRef = useRef(null);

  // Ensure Categoryget is always an array
  const Categoryget = useSelector((state) => state.category?.Categoryget || []);
  const cart = useSelector((state) => state.cart.cart.cart || []);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const token = Cookies.get("accesstoken");

  const userlogout = () => {
    dispatch(logout(navigate));
    setShowUserMenu(false);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    dispatch(getcategory());
  }, [dispatch]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    setResults(
      value.trim() === ""
        ? []
        : Categoryget.filter((cat) =>
            cat.categoryname.toLowerCase().includes(value.toLowerCase())
          ).map((cat) => cat.categoryname)
    );
  };

  const toggleMobileSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen) {
      setQuery("");
      setResults([]);
    }
  };

  const openSignInModal = () => {
    setIsForm(true);
    setIsMenuOpen(false);
  };

  const closeSignInModal = () => {
    setIsForm(false);
  };

  const handleUserClick = () => {
    if (!token) {
      setIsForm(true);
    } else {
      setShowUserMenu(!showUserMenu);
    }
  };

  const handlewishClick = () => {
    if (!token) {
      setIsForm(true);
    } else {
      navigate("/wishlist");
    }
  };

  useEffect(() => {
    dispatch(getproductfromcart());
  }, [dispatch]);

  // Calculate total quantity of items in the cart
  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showUserMenu]);

  return (
    <>
      <header className="w-full">
        {/* Top Bar */}
        <div className="bg-[#544f49] text-white text-[10px] sm:text-[12px] tracking-wider text-center py-1 sm:py-2 px-2">
          <span className="hidden sm:inline">Free shipping on orders of 6 items or more</span>
          <span className="sm:hidden">Free shipping 6+ items</span>
        </div>

        {/* Main Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="mx-auto flex items-center justify-between py-2 px-3 lg:px-16">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden flex flex-col items-center justify-center w-6 h-6 space-y-1"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`w-4 h-0.5 bg-gray-600 transition-all ${isMenuOpen ? "rotate-45 translate-y-1.5" : ""}`}></span>
              <span className={`w-4 h-0.5 bg-gray-600 transition-all ${isMenuOpen ? "opacity-0" : ""}`}></span>
              <span className={`w-4 h-0.5 bg-gray-600 transition-all ${isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
            </button>

            {/* Logo */}
            <div className="flex items-center space-x-2">
              <img src={logo} alt="Logo" className="h-12 sm:h-16 md:h-18 hidden lg:block lg:h-19 w-auto cursor-pointer" onClick={() => navigate("/")} />
              <img src={logo} alt="Logo" className="h-12 sm:h-12 md:h-12 lg:hidden w-auto" onClick={() => navigate("/")} />
            </div>

            {/* Desktop Search + Icons */}
            <div className="hidden lg:flex w items-center space-x-3 relative">
              <div className="relative w-full lg:min-w-123">
                <input
                  type="text"
                  value={query}
                  onChange={handleSearch}
                  placeholder="Search for products"
                  className="w-full border border-gray-200 rounded-sm pl-5 pr-10 py-2 text-sm focus:outline-none transition-colors"
                />
                <button className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#000] transition-colors">
                  <SearchIcon className="w-5 h-5" />
                </button>
                {query && (
                  <div className="absolute top-11 left-0 w-full bg-white border rounded-md shadow-lg z-20 max-h-60 overflow-y-auto">
                    {results.map((item, i) => (
                      <div
                        key={i}
                        className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer border-b border-gray-50 last:border-b-0"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Icons */}
              <div ref={userMenuRef} className="flex items-center space-x-2 lg:-space-x-[2px] relative">
                <button className="p-2 hover:bg-gray-100 rounded-full" onClick={handlewishClick}>
                  <HeartIcon className="h-5 w-5 lg:h-6 lg:w-6 text-[#000]" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full relative" onClick={() => {
                  handlewishClick();
                  navigate("/shopping_cart");
                }}>
                  <CartIcon className="h-4 w-4 lg:h-5 lg:w-5 text-[#000]" />
                  {totalCartItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#b4893e] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {totalCartItems}
                    </span>
                  )}
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full" onClick={handleUserClick}>
                  <UserIcon className="h-5 w-5 lg:h-6 lg:w-6 text-[#000]" />
                </button>
                {showUserMenu && token && (
                  <div className="absolute top-10 right-0 w-56 bg-white border border-gray-200 shadow-lg z-99">
                    <ul className="py-2">
                      <li onClick={() => { navigate("/profile"); setShowUserMenu(false); }} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Profile</li>
                      <li onClick={() => { navigate("/orders"); setShowUserMenu(false); }} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Orders</li>
                      <li onClick={() => { navigate("/wishlist"); setShowUserMenu(false); }} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Wishlist</li>
                      <li onClick={() => { navigate("/address-book"); setShowUserMenu(false); }} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Address Book</li>
                      <li onClick={() => { navigate("/wallet"); setShowUserMenu(false); }} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Wallet</li>
                      <li onClick={() => { userlogout(); setShowUserMenu(false); }} className="px-4 py-2 hover:bg-gray-100 text-red-500 cursor-pointer">Logout</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Icons */}
            <div className="flex lg:hidden items-center space-x-[5px]">
              <button onClick={toggleMobileSearch} className="p-1">
                <SearchIcon className="h-5 w-5 text-[#000]" />
              </button>
              <button className="p-1" onClick={handlewishClick}>
                <HeartIcon className="h-5 w-5 text-[#000]" />
              </button>
              <button className="p-1 relative" onClick={() => {
                handlewishClick();
                navigate("/shopping_cart");
              }}>
                <CartIcon className="h-4 w-4 text-[#000]" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#b4893e] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {totalCartItems}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          <div className={`fixed inset-0 bg-black/40 lg:hidden z-40 ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`} onClick={() => setIsMenuOpen(false)}></div>

          {/* Side Drawer Menu */}
          <div className={`fixed top-0 left-0 h-full w-80 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
            {/* Menu Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-7 h-7 bg-[#b4893e] rounded-full flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg text-black-900">{token ? "Account" : "Guest"}</span>
              </div>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Scrollable Menu Content */}
            <div className="flex flex-col h-[calc(100%-64px)] overflow-y-auto px-2 py-6">
              <nav className="space-y-1">
                {/* Safe rendering: Only map if Categoryget is an array */}
                {Array.isArray(Categoryget) && Categoryget.map((item, i) => (
                  <a
                    key={i}
                    onClick={() => {
                      navigate(`/c/${item.slug}`);
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center px-3 py-2 text-black-900 rounded-md transition-colors text-base font-medium cursor-pointer"
                  >
                    {item.categoryname}
                  </a>
                ))}

                {token && (
                  <>
                    <a onClick={() => { navigate("/profile"); setIsMenuOpen(false); }} className="flex items-center px-3 py-2 text-black-900 rounded-md transition-colors text-base font-medium cursor-pointer">Profile</a>
                    <a onClick={() => { navigate("/Order"); setIsMenuOpen(false); }} className="flex items-center px-3 py-2 text-black-900 rounded-md transition-colors text-base font-medium cursor-pointer">Orders</a>
                    <a onClick={() => { navigate("/Wish"); setIsMenuOpen(false); }} className="flex items-center px-3 py-2 text-black-900 rounded-md transition-colors text-base font-medium cursor-pointer">Wishlist</a>
                    <a onClick={() => { navigate("/Adressbook"); setIsMenuOpen(false); }} className="flex items-center px-3 py-2 text-black-900 rounded-md transition-colors text-base font-medium cursor-pointer">Address Book</a>
                    <a onClick={() => { navigate("/Wallate"); setIsMenuOpen(false); }} className="flex items-center px-3 py-2 text-black-900 rounded-md transition-colors text-base font-medium cursor-pointer">Wallet</a>
                    <button onClick={userlogout} className="w-full bg-[#b4893e] text-white py-3 px-4 rounded-md font-medium hover:bg-[#c19b26] transition-colors">
                      Logout
                    </button>
                  </>
                )}
              </nav>
            </div>

            {/* Login Button */}
            {!token && (
              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
                <button onClick={openSignInModal} className="w-full bg-[#b4893e] text-white py-3 px-4 rounded-md font-medium hover:bg-[#c19b26] transition-colors">
                  Login / Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Sign In Modal */}
      {isform && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4" onClick={closeSignInModal}>
          <div onClick={(e) => e.stopPropagation()}>
            <SignIn open={true} onClose={closeSignInModal} />
          </div>
        </div>
      )}
    </>
  );
}

export default Header;