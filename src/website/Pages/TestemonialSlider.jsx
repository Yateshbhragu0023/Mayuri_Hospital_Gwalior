import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import room1 from "../../assets/IMG/room1 (1).avif"
import room2 from "../../assets/IMG/room1 (2).avif"
import room3 from "../../assets/IMG/room1 (1).webp"
import "swiper/css";
import "swiper/css/pagination";

const TestemonialSlider = () => {
  const slides = [
    {
      img: room1,
      title: "A LITTLE ABOUT US",
      desc: "Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Fusce dapibus, tellus ac cursus commodo.",
    },
    {
      img: room2,
      title: "TRAVEL PLAN MAG",
      desc: "Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Fusce dapibus, tellus ac cursus commodo.",
    },
    {
      img: room3,
      title: "OUR JOURNEY",
      desc: "Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Fusce dapibus, tellus ac cursus commodo.",
    },
  ];

  return (
    <section className="py-12 px-6 md:px-16 bg-gradient-to-r from-white text-center to-gray-50">
         <h2 className="text-2xl md:text-3xl font-semibold uppercase tracking-wide mb-2">
                    HOTEL MASTER’S <span className="text-purple-500">ROOMS</span> 
                </h2>
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 2 },
        }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col items-center text-center p-6">
              <img
                src={slide.img}
                alt={slide.title}
                className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover shadow-lg mb-4"
              />
              <h3 className="text-lg text-purple-500 font-semibold tracking-wide mb-2">
                {slide.title}
              </h3>
              <p className="text-sm text-gray-600 max-w-md">{slide.desc}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default TestemonialSlider;