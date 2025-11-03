import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getcategory } from "../../../Redux/Slice/Category";

function Navbar() {
  const Categoryget = useSelector((state) => state.category?.Categoryget || []);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getcategory());
  }, [dispatch]);

  const navigate = useNavigate();

  // Format label: replace '-' with ' ' and title case
  const formatLabel = (name) => {
    if (!name) return "";
    return name
      .replace(/-/g, " ")
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  // ✅ If no categories, don’t render navbar
  if (!Array.isArray(Categoryget) || Categoryget.length === 0) {
    return null;
  }

  return (
    <div className="lg:block hidden w-full bg-white z-50 sticky top-0">
      <nav className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <ul className="flex justify-center items-center space-x-7 pt-2.5 pb-3 px-4">
            {Categoryget.map(
              (item, index) =>
                item?.isactive && (
                  <li key={index}>
                    <button
                      onClick={() => navigate(`/c/${item?.slug || ""}`)}
                      style={{ wordSpacing: "3.5px" }}
                      className="
                        relative 
                        text-[#000] text-[15.5px] font-[500] 
                        transition-all duration-300
                        hover:text-[#b4853e]
                        whitespace-nowrap
                        after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2  after:-bottom-[15px] 
                        after:h-[2px] after:w-0 after:bg-[#b4853e]
                        hover:after:w-full
                        after:transition-all after:duration-300
                        cursor-pointer
                      "
                    >
                      {formatLabel(item?.categoryname)}
                    </button>
                  </li>
                )
            )}
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
