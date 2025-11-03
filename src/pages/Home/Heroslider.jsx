import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useSelector, useDispatch } from "react-redux";
import { getcarousal } from "../../Redux/Slice/carousel";
import Leftarrow from "../../assets/icons/Leftarrow";
import Rightarrow from "../../assets/icons/RightArrow";
import { useNavigate } from "react-router-dom";

function HeroSlider() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const swiperRef = useRef(null);
  const carousel = useSelector((state) => state.carousal?.Carousalget || []);

  useEffect(() => {
    dispatch(getcarousal());
  }, [dispatch]);

  const handleSlideClick = (slug) => {
    if (!slug) {
      console.error("Slug is undefined or empty");
      return;
    }
    navigate(`/c/${slug}`);
  };

  // ✅ If no carousel data, render nothing
  if (!Array.isArray(carousel) || carousel.length === 0) {
    return null;
  }

  return (
    <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]">
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        className="w-full h-full"
        slidesPerView={1}
        spaceBetween={20}
        loop={true}
        modules={[Navigation, Autoplay]}
        navigation={{
          prevEl: ".swiper-button-prev-custom",
          nextEl: ".swiper-button-next-custom",
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => {
          const realIndex = swiper.realIndex;
          if (
            carousel[realIndex]?.mediaType === "video" &&
            videoRef.current
          ) {
            swiper.autoplay.stop();
            videoRef.current.currentTime = 0;
            videoRef.current.play();

            videoRef.current.onended = () => {
              swiper.autoplay.start();
            };
          } else if (videoRef.current) {
            videoRef.current.pause();
          }
        }}
      >
        {carousel.map((item, index) => (
          <SwiperSlide key={item?._id || index}>
            {item?.mediaType === "video" ? (
              <video
                ref={videoRef}
                src={item?.mobileimage || item?.desktopimage || ""}
                className="w-full h-full object-cover rounded-md cursor-pointer"
                muted
                playsInline
                controls={false}
                onClick={() => handleSlideClick(item?.slug)}
                onError={(e) => (e.target.style.display = "none")}
              />
            ) : (
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet={item?.mobileimage || item?.desktopimage || ""}
                />
                <img
                  src={item?.desktopimage || ""}
                  alt={item?.slug || "carousel image"}
                  className="w-full h-full object-cover rounded-md cursor-pointer"
                  onClick={() => handleSlideClick(item?.slug)}
                  onError={(e) => (e.target.style.display = "none")}
                />
              </picture>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Arrows */}
      <div className="swiper-button-prev-custom absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/40 hover:bg-white/70 p-2 rounded-full">
        <Leftarrow />
      </div>
      <div className="swiper-button-next-custom absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/40 hover:bg-white/70 p-2 rounded-full">
        <Rightarrow />
      </div>
    </div>
  );
}

export default HeroSlider;
