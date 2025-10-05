import React from "react";
import { MdChevronRight } from "react-icons/md";
import { TbShoppingCartPlus } from "react-icons/tb";
import img1 from "../assets/featured_img1.webp";
import img1_2 from "../assets/featured_img1-2.webp";
import img2 from "../assets/featured_img2.webp";
import img2_2 from "../assets/featured_img2-2.webp";
import img4 from "../assets/featured_img4.webp";
import img4_2 from "../assets/featured_img4-2.webp";
import img5 from "../assets/featured_img5.webp";
import img5_2 from "../assets/featured_img5-2.webp";

const Feautered = () => {
  const featured_products = [
    {
      title: "3 Piece Unstitched Printed Lawn Suit CLP-52068",
      price: "2,300",
      image1: img1,
      image2: img1_2,
    },
    {
      title: "3 Piece Unstitched Printed Lawn Suit CLP-52068",
      price: "2,300",
      image1: img2,
      image2: img2_2,
    },
    {
      title: "3 Piece Unstitched Printed Lawn Suit CLP-52068",
      price: "2,300",
      image1: img4,
      image2: img4_2,
    },
    {
      title: "3 Piece Unstitched Printed Lawn Suit CLP-52068",
      price: "2,300",
      image1: img5,
      image2: img5_2,
    },
  ];
  return (
    <div className="mx-10 my-10">
      <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
        <div className="flex flex-col md:items-start items-center gap-4 mb-5">
          <h2 className="font-semibold uppercase text-5xl md:text-start text-center">
            Featured
          </h2>
          <p className="text-lg md:text-start text-center">
            From everyday essentials to statement pieces, find the perfect look
            in every category.
          </p>
          <button className="flex items-center justify-center gap-2 text-white bg-black px-7 py-4 rounded-xl">
            <span>Shop</span>
            <MdChevronRight className="text-2xl" />
          </button>
        </div>
        {featured_products.map((item, index) => {
          return (
            <div
              className="flex flex-col "
              key={index}
            >
              <div className="relative h-[650px] group overflow-hidden">
                <img
                  src={item.image1}
                  alt={item.title}
                  className="rounded-lg h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                />
                <img
                  src={item.image2}
                  alt={item.title}
                  className="rounded-lg w-full h-full object-cover absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              <div className="w-full flex justify-between items-center mt-3">
                <p className="text-green-400 border border-green-400 px-6 py-1 rounded-full">
                  New
                </p>
                <div className="bg-[#DFDEDE] text-gray-700 text-[14px] rounded flex items-center gap-1 p-2 cursor-pointer">
                  <TbShoppingCartPlus />
                  <span>Add to Cart</span>
                </div>
              </div>
              <h2 className="font-semibold text-2xl mt-4">{item.title}</h2>
              <p className="font-semibold text-xl">Rs.{item.price}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Feautered;
