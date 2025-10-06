import React from "react";
import { TbShoppingCartPlus } from "react-icons/tb";
import { Link } from "react-router-dom";

const ProductsMap = ({
  title,
  price,
  hover_image,
  visible_image,
  discount,
  sold_out,
  is_new,
  id
}) => {
  return (
    <Link to={`/product/${id}`}>
      <div className="flex flex-col cursor-pointer">
        <div className="relative h-[650px] group overflow-hidden">
          <img
            src={visible_image}
            alt={title}
            className="rounded-lg h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-0"
          />
          <img
            src={hover_image}
            alt={title}
            className="rounded-lg w-full h-full object-cover absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          {discount ? (
            <div className="absolute top-0 right-0 bg-red-800 text-white text-xl rounded-md px-5 py-2 uppercase">
              <p>{discount}</p>
            </div>
          ) : null}
          {sold_out ? (
            <div className="absolute left-1 top-1 bg-white text-gray-400 text-sm rounded-sm px-2 py-1 uppercase">
              <p>{sold_out}</p>
            </div>
          ) : null}
        </div>
        <div className="w-full flex gap-6 items-center mt-3">
          {is_new && (
            <p className="text-green-400 border border-green-400 px-6 py-1 rounded-full">
              New
            </p>
          )}
        </div>
        <h2 className="font-semibold text-2xl mt-4">{title}</h2>
        <div className="flex items-center justify-between">
          <p className="font-semibold text-xl">Rs.{price}</p>
          <div className="bg-[#DFDEDE] text-gray-700 text-[14px] rounded flex items-center gap-1 p-2 cursor-pointer">
            <TbShoppingCartPlus />
            <span>Add to Cart</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductsMap;
