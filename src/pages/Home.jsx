import React from "react";
import Hero from "../components/Hero";
import Shop_by_category from "../components/Shop_by_category";
import Feautered from "../components/Feautered";
import Hero2 from "../components/Hero2";

const Home = () => {
  return (
    <div>
      <Hero />
      <Shop_by_category />
      <Feautered />
      <Hero2/>
    </div>
  );
};

export default Home;
