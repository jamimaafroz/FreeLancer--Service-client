import React from "react";
import Slider from "react-slick";
import { baseUrl } from "./config";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Banner = () => {
  const settings = {
    dots: true,
    fade: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    waitForAnimate: false,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="slider-container max-w-5xl mx-auto mt-8">
      <Slider {...settings}>
        <div>
          <img
            src={baseUrl + "/abstract01.jpg"}
            alt="Slide 1"
            className="w-full h-auto rounded"
          />
        </div>
        <div>
          <img
            src={baseUrl + "/abstract02.jpg"}
            alt="Slide 2"
            className="w-full h-auto rounded"
          />
        </div>
        <div>
          <img
            src={baseUrl + "/abstract03.jpg"}
            alt="Slide 3"
            className="w-full h-auto rounded"
          />
        </div>
        <div>
          <img
            src={baseUrl + "/abstract04.jpg"}
            alt="Slide 4"
            className="w-full h-auto rounded"
          />
        </div>
      </Slider>
    </div>
  );
};

export default Banner;
