import React from "react";
import video1 from "../assets/video1.mp4";
import { MdChevronRight } from "react-icons/md";

const Hero2 = () => {
  return (
    <div className="my-10">
      <div className="w-full bg-[#F5F5F5] flex lg:flex-row flex-col">
        <div className="lg:w-[50%] w-full">
          <video className="w-full" autoPlay loop muted>
            <source src={video1} type="video/mp4" />
          </video>
        </div>
        <div className="lg:w-[50%] w-full flex flex-col md:items-start items-center justify-center gap-4 px-14 py-12">
          <h2 className="font-semibold uppercase text-5xl md:text-start text-center">
            SHOP BY CATEGORY
          </h2>
          <p className="text-lg md:text-start text-center">
            From everyday essentials to statement pieces, find the perfect look
            in every category.
          </p>
          <button className="flex items-center justify-center gap-2 text-white bg-black px-7 py-4 rounded-xl">
            <span>View All Collections</span>
            <MdChevronRight className="text-2xl" />
          </button>
        </div>
      </div>
      <div className="w-full bg-[#F5F5F5] flex lg:flex-row flex-col">
        <div className="lg:w-[50%] w-full flex flex-col md:items-start items-center justify-center gap-4 px-14 py-12">
          <h2 className="font-semibold uppercase text-5xl md:text-start text-center">
            SHOP BY CATEGORY
          </h2>
          <p className="text-lg md:text-start text-center">
            From everyday essentials to statement pieces, find the perfect look
            in every category.
          </p>
          <button className="flex items-center justify-center gap-2 text-white bg-black px-7 py-4 rounded-xl">
            <span>View All Collections</span>
            <MdChevronRight className="text-2xl" />
          </button>
        </div>
        <div className="lg:w-[50%] w-full">
          <video className="w-full" autoPlay loop muted>
            <source src={video1} type="video/mp4" />
          </video>
        </div>
      </div>
    </div>
  );
};

export default Hero2;
