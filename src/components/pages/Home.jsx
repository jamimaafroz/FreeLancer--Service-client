import React from "react";
import Banner from "./Banner";
import PopularCategories from "./PopularCategories";
import HowItWorks from "./HowItWorks";
import Featured from "./Featured";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <PopularCategories></PopularCategories>
      <Featured></Featured>
      <HowItWorks></HowItWorks>
    </div>
  );
};

export default Home;
