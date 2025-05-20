import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { NavLink } from "react-router";

// Arrow components outside blur layer
function SampleNextArrow({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-[#85B09A] text-black px-3 py-2 rounded-full hover:bg-gray-600"
    >
      ❯
    </button>
  );
}

function SamplePrevArrow({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-[#85B09A] text-blacl px-3 py-2 rounded-full hover:bg-gray-600"
    >
      ❮
    </button>
  );
}

const Banner = () => {
  const settings = {
    dots: true,
    fade: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false, // we'll manually add arrows outside blurred area
  };

  // sliderRef will allow us to control next/prev manually
  const sliderRef = React.useRef();

  return (
    <div className="relative max-w-7xl mx-auto h-[600px] overflow-hidden">
      {/* Blurred Slider */}
      <div className="absolute inset-0 z-0 blur-xs">
        <Slider ref={sliderRef} {...settings}>
          <div>
            <img
              src="https://i.ibb.co/7dwwTSSS/pexels-cottonbro-4065891.jpg"
              alt="Slide 1"
              className="w-full h-[600px] object-cover"
            />
          </div>
          <div>
            <img
              src="https://i.ibb.co/Rp9TWtf3/pexels-karolina-grabowska-6958511.jpg"
              alt="Slide 2"
              className="w-full h-[600px] object-cover"
            />
          </div>
          <div>
            <img
              src="https://i.ibb.co/6Rgv88Dq/pexels-mikhail-nilov-8937900.jpg"
              alt="Slide 3"
              className="w-full h-[600px] object-cover"
            />
          </div>
          <div>
            <img
              src="https://i.ibb.co/cSgF0Jgk/pexels-yaroslav-shuraev-8844565.jpg"
              alt="Slide 4"
              className="w-full h-[600px] object-cover"
            />
          </div>
        </Slider>
      </div>

      {/* Foreground Card */}
      <div className="absolute z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-1/2">
        <div className=" bg-[#F0FFF0]/70 rounded-xl p-8 shadow-lg text-center text-[#1F305E]">
          <h2 className="text-3xl font-bold mb-6">What are you looking for?</h2>
          <p className="text-lg mb-6">
            We are giving you an opportunity to bring your dreams to life! Join
            us and take a step towards your goal of becoming a freelance worker!
          </p>
          <NavLink to="/Login">
            <button className="btn btn-outline btn-success p-4">Login</button>
          </NavLink>
        </div>
      </div>

      {/* Unblurred Arrows */}
      <SamplePrevArrow onClick={() => sliderRef.current?.slickPrev()} />
      <SampleNextArrow onClick={() => sliderRef.current?.slickNext()} />
    </div>
  );
};

export default Banner;
