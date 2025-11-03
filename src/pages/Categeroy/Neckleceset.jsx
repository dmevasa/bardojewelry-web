import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay, Navigation } from "swiper/modules";
import Leftarrow from "../../assets/icons/Leftarrow";
import Rightarrow from "../../assets/icons/RightArrow";
import Category from "./category";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getcategory } from "../../Redux/Slice/Category";
// import Rightarrow from "../../assets/icons/Rightarrow";

function Neckleceset() {
  const swiperRef = useRef(null);
  const bannerSwiperRef = useRef(null);
  const navigate = useNavigate();
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [isBannerBeginning, setIsBannerBeginning] = useState(true);
  const [isBannerEnd, setIsBannerEnd] = useState(false);
  const { categoryname } = useParams();

  const Categoryget = useSelector((state) => state.category?.Categoryget || []);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getcategory());
  }, [dispatch]);

  const handleSlideChange = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  const handleBannerSlideChange = (swiper) => {
    setIsBannerBeginning(swiper.isBeginning);
    setIsBannerEnd(swiper.isEnd);
  };

  const handlePrev = () => {
    if (swiperRef.current) swiperRef.current.slidePrev();
  };

  const handleNext = () => {
    if (swiperRef.current) swiperRef.current.slideNext();
  };

  const handleBannerPrev = () => {
    if (bannerSwiperRef.current) bannerSwiperRef.current.slidePrev();
  };

  const handleBannerNext = () => {
    if (bannerSwiperRef.current) bannerSwiperRef.current.slideNext();
  };

  const selectedCategory = Categoryget?.find(
    (category) => category.slug === categoryname
  );

  const bannerCount = selectedCategory?.categorybanner?.length || 0;

  return (
    <>
      {/* Main Slider */}
      <div className="w-[100%] relative mx-auto" style={{ height: "300px" }}>
        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          speed={600}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={handleSlideChange}
          onInit={handleSlideChange}
          style={{ height: "100%" }}
          modules={[Navigation]}
        >
          {selectedCategory?.sliderimage?.length > 0 ? (
            selectedCategory.sliderimage.map((image, index) => (
              <SwiperSlide key={index} style={{ height: "100%" }}>
                <img
                  src={image}
                  alt={`${selectedCategory.categoryname} ${index + 1}`}
                  className="w-full h-full object-cover"
                  style={{ height: "100%", width: "100%" }}
                />
              </SwiperSlide>
            ))
          ) : (
            <SwiperSlide style={{ height: "100%" }}>
              <img
                src="https://via.placeholder.com/800x300?text=No+Image+Available"
                alt="No Image"
                className="w-full h-full object-cover"
                style={{ height: "100%", width: "100%" }}
              />
            </SwiperSlide>
          )}
        </Swiper>

        <div
          onClick={handlePrev}
          className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-all"
        >
          <Leftarrow />
        </div>

        <div
          onClick={handleNext}
          className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-all"
        >
          <Rightarrow />
        </div>
      </div>

      {/* Banner Slider */}
      {selectedCategory?.categorybanner?.length > 2 && (
        <div className="w-[95%] sm:w-[90%] lg:w-[85%] relative mx-auto mt-6 sm:mt-10">
          <div className="relative" style={{ height: "120px" }}>
            <Swiper
              spaceBetween={20}
              slidesPerView={2.3}
              centeredSlides={bannerCount === 1}
              loop={true}
              loopedSlides={bannerCount}
              slidesPerGroup={1}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              speed={800}
              onSwiper={(swiper) => (bannerSwiperRef.current = swiper)}
              onSlideChange={handleBannerSlideChange}
              onInit={handleBannerSlideChange}
              style={{ height: "100%" }}
              modules={[Autoplay, Navigation]}
              breakpoints={{
                480: {
                  slidesPerView: bannerCount === 1 ? 1 : 1.5,
                  spaceBetween: 20,
                  centeredSlides: bannerCount === 1,
                },
                640: {
                  slidesPerView: bannerCount === 1 ? 1 : 1.8,
                  spaceBetween: 25,
                  centeredSlides: bannerCount === 1,
                },
                768: {
                  slidesPerView: bannerCount === 1 ? 1 : 2,
                  spaceBetween: 25,
                  centeredSlides: false,
                },
                1024: {
                  slidesPerView: bannerCount === 1 ? 1 : 2.2,
                  spaceBetween: 30,
                  centeredSlides: false,
                },
                1280: {
                  slidesPerView: bannerCount === 1 ? 1 : 2.5,
                  spaceBetween: 30,
                  centeredSlides: false,
                },
              }}
            >
              {selectedCategory.categorybanner.map((banner, index) => (
                <SwiperSlide key={index} style={{ height: "100%" }}>
                  <div className="w-full h-full rounded-sm overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-[1.02]">
                    <img
                      src={banner}
                      alt={`${selectedCategory.categoryname} Banner ${
                        index + 1
                      }`}
                      className="w-full h-full object-cover"
                      style={{ height: "100%", width: "100%" }}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {bannerCount > 0 && (
              <>
                <div
                  onClick={handleBannerPrev}
                  className="hidden md:flex absolute left-[-40px] top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-all"
                >
                  <Leftarrow />
                </div>

                <div
                  onClick={handleBannerNext}
                  className="hidden md:flex absolute right-[-40px] top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-all"
                >
                  <Rightarrow />
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <Category Category={categoryname} />
    </>
  );
}

export default Neckleceset;