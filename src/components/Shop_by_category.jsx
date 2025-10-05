import React, { useState, useRef } from "react";
import { MdChevronRight } from "react-icons/md";
import { MdChevronLeft } from "react-icons/md";
import img1 from "../assets/shop_by_category_img1.avif";
import img2 from "../assets/shop_by_category_img2.avif";
import img3 from "../assets/shop_by_category_img3.avif";
import img4 from "../assets/shop_by_category_img4.avif";
import img5 from "../assets/shop_by_category_img5.avif";

const Shop_by_category = () => {
  const brands = [
    { id: 1, name: "KK Studio", image: img1 },
    { id: 2, name: "Luxury Pret", image: img2 },
    { id: 3, name: "Rozmara", image: img3 },
    { id: 4, name: "KK Kids", image: img4 },
    { id: 5, name: "Accessories", image: img5 },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerSlide = window.innerWidth > 1024 ? 3 : 2;
  const totalItems = brands.length;
  const maxIndex = totalItems - itemsPerSlide;

  const nextSlide = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="mx-10 my-10">
      <div className="w-full flex lg:flex-row flex-col justify-between items-center">
        <div className="lg:w-[40%] w-full flex flex-col md:items-start items-center gap-4 mb-5">
          <h2 className="font-semibold uppercase text-5xl md:text-start text-center">SHOP BY CATEGORY</h2>
          <p className="text-lg md:text-start text-center">
            From everyday essentials to statement pieces, find the perfect look
            in every category.
          </p>
          <button className="flex items-center justify-center gap-2 text-white bg-black px-7 py-4 rounded-xl">
            <span>View All Collections</span>
            <MdChevronRight className="text-2xl" />
          </button>
        </div>
        <div className="lg:w-[60%] w-full">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${
                  currentIndex * (100 / itemsPerSlide)
                }%)`,
                width: `${(totalItems / itemsPerSlide) * 100}%`,
              }}
            >
              {brands.map((brand, index) => (
                <div
                  key={brand.id}
                  className="flex-shrink-0 md:w-[calc(100%/5)] w-[calc(100%/3)] px-2"
                >
                  <div className="bg-white overflow-hidden transition-shadow duration-300 cursor-pointer h-full rounded-lg">
                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="w-full h-74 object-cover rounded-lg"
                    />
                    <div className="p-3 text-center">
                      <h3 className="font-semibold text-lg text-gray-800">
                        {brand.name}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center mt-4 space-x-4">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`w-10 h-10 rounded-full flex items-center justify-center border ${
                currentIndex === 0
                  ? "border-gray-300 text-gray-400 cursor-not-allowed"
                  : "border-gray-300 hover:bg-gray-100 text-gray-700"
              }`}
              aria-label="Previous slide"
            >
              <MdChevronLeft className="text-2xl" />
            </button>
            <button
              onClick={nextSlide}
              disabled={currentIndex >= maxIndex}
              className={`w-10 h-10 rounded-full flex items-center justify-center border ${
                currentIndex >= maxIndex
                  ? "border-gray-300 text-gray-400 cursor-not-allowed"
                  : "border-gray-300 hover:bg-gray-100 text-gray-700"
              }`}
              aria-label="Next slide"
            >
              <MdChevronRight className="text-2xl" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop_by_category;
