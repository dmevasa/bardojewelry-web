import React, { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { ArrowRightIcon } from "lucide-react";
import Leftarrow from "../assets/icons/Leftarrow";
// import RightArrow from "../assets/icons/RightArrow";
import ProductCard from "./ProductCard";
import { useNavigate } from "react-router-dom";
import Rightarrow from "../assets/icons/Rightarrow";

function ProductCarousel({ title, products = [], height , slug }) {
  const [canSlidePrev, setCanSlidePrev] = useState(false);
  const [canSlideNext, setCanSlideNext] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [showArrows, setShowArrows] = useState(false);
  const navigate = useNavigate();


  console.log(products , "dfghjkldfghjkl")

  const swiperRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const updateArrows = (swiper) => {
    if (!swiper) return;
    setShowArrows(swiper.slides.length > swiper.params.slidesPerView);
    setCanSlidePrev(!swiper.isBeginning);
    setCanSlideNext(!swiper.isEnd);
  };

  // ✅ Safe re-init navigation when refs + swiper exist
  useEffect(() => {
    if (
      swiperRef.current &&
      prevRef.current &&
      nextRef.current &&
      swiperRef.current.params?.navigation
    ) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, [prevRef.current, nextRef.current]);

  // ✅ Defensive: make sure products is a valid array
  const validProducts = Array.isArray(products) ? products : [];

  // ✅ Graceful fallback
  if (validProducts.length === 0) {
    return (
      <div className="sm:w-[87%] mx-auto py-8 w-[95%] text-center text-gray-500">
        Loading products...
      </div>
    );
  }

  return (
    <div className="sm:w-[87%] mx-auto py-8 w-[95%]">
      {/* Heading */}
      <div className="flex justify-between">
        <h2 className="text-18px md:text-[21px] font-medium section-title mb-8">
          {title}
        </h2>
        <button className="relative flex items-center gap-2 text-[#b87a2c] font-medium text-sm cursor-pointer" onClick={() => navigate(`/c/${slug}`)}>
          <span className="absolute -left-3 w-10 h-10 bg-[#e6d4bd] rounded-full opacity-40"></span>
          <span className="relative">View All</span>
          <ArrowRightIcon />
        </button>
      </div>

      {/* Swiper */}
      <div className="relative">
        <Swiper
          modules={[Navigation]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            updateArrows(swiper);
          }}
          onSlideChange={() => updateArrows(swiperRef.current)}
          spaceBetween={16}
          breakpoints={{
            320: { slidesPerView: 1.5 },
            480: { slidesPerView: 2.5 },
            640: { slidesPerView: 3.2 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
        >
          {validProducts.map((product) => (
            <SwiperSlide key={product?._id || Math.random()}>
              <ProductCard product={product} height={height} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows */}
        {isDesktop && showArrows && (
          <>
            <div
              ref={prevRef}
              className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 cursor-pointer transition-opacity ${
                canSlidePrev ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Leftarrow />
            </div>
            <div
              ref={nextRef}
              className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 cursor-pointer transition-opacity ${
                canSlideNext ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Rightarrow />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ProductCarousel;
