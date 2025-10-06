import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoHeart } from "react-icons/go";
import { IoCartOutline } from "react-icons/io5";
import { HiMenuAlt2 } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";
import Searchbar from "./ui/Searchbar";

const Navbar = () => {
  // menu
  const [rightToggle, setRightToggle] = useState(true);
  const handleToggle = () => {
    setRightToggle(!rightToggle);
  };
  const closeMenu = () => {
    setRightToggle(!rightToggle);
  };

  const navigate = useNavigate();

  const links = [
    { name: "Women", path: "/" },
    { name: "Men", path: "/" },
    { name: "Sale", path: "/" },
    { name: "Kids", path: "/" },
    { name: "Accessories", path: "/" },
  ];
  return (
    <div className="flex flex-col justify-center items-center gap-5 pt-6 px-6 py-5">
      <div className="flex justify-between items-center w-full">
        <div className="flex gap-4">
          {/* menu button */}
          <div
            className="lg:hidden flex transition-all duration-300"
            onClick={handleToggle}
          >
            {rightToggle ? <HiMenuAlt2 size={35} /> : <IoMdClose size={35} />}
          </div>
          {/* logo */}
          <div>
            <Link to={"/"}>
              <h1 className="text-3xl font-bold font-poppins text-black cursor-pointer">
                Clothing shop
              </h1>
            </Link>
          </div>
        </div>
        {/* search bar component for navbar */}
        <Searchbar />
        <div className="flex gap-4">
          <div className="flex items-center justify-center gap-2 text-3xl">
            {/* Wishlist Link And icon */}
            <Link to="/wishlist">
              <GoHeart />
            </Link>
            {/* Cart link and icon */}
            <Link to="/cart" className="relative">
              <IoCartOutline />
              <div className="absolute top-[-8px] right-[-8px] bg-[#DB4444] text-white rounded-full w-[20px] h-[20px] text-[16px] flex items-center justify-center">
                1
              </div>
            </Link>
          </div>
        </div>
      </div>

      <div
        className={`flex items-center justify-center lg:w-auto w-full z-50 lg:static absolute top-20 left-0 ${
          rightToggle
            ? "-translate-x-full lg:translate-0 -right-full"
            : "translate-x-0 left-0"
        } bg-white lg:h-auto h-screen transition-transform duration-300`}
      >
        <ul className="flex lg:flex-row flex-col justify-center items-center gap-4 lg:gap-10">
          {links.map((link, index) => (
            <li
              key={index}
              className="lg:text-[16px] text-2xl font-poppins text-black"
              onClick={() => {
                closeMenu();
                if (link.title === "Logout") {
                  logout();
                }
              }}
            >
              <Link to={link.path}>{link.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
