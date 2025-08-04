import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import Dropdown from "../components/molecules/Dropdown";

const Header = ({ user, onLogout }) => {
  const [isKelasDropdownOpen, setIsKelasDropdownOpen] = useState(false);
  const [isAvatarDropdownOpen, setIsAvatarDropdownOpen] = useState(false);

  // Function to toggle the "Kelas" dropdown only
  const toggleKelasDropdown = () => {
    setIsKelasDropdownOpen((prev) => !prev);
    setIsAvatarDropdownOpen(false); // Ensure the avatar dropdown is closed when "Kelas" dropdown is opened
  };

  // Function to toggle the avatar dropdown only
  const toggleAvatarDropdown = () => {
    setIsAvatarDropdownOpen((prev) => !prev);
    setIsKelasDropdownOpen(false); // Ensure the "Kelas" dropdown is closed when avatar dropdown is opened
  };

  return (
    <div className="w-full fixed bg-white lg:z-50">
      <div className="mx-16">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-8">
            <div className="flex items-center font-bold gap-1 text-3xl">
              <img src={logo} className="w-16 -mr-4" alt="Logo" />
            </div>
            <nav className="flex items-center gap-8 text-sm xl:text-base font-semibold">
              <ul className="flex gap-8">
                <li className="hover:text-primary transition-all ease-in duration-100">
                  <Link to="/">Home</Link>
                </li>
                <li className="hover:text-primary transition-all ease-in duration-100">
                  <Link to="/guru">Guru</Link>
                </li>
                <li className="relative">
                  <button
                    onClick={toggleKelasDropdown}
                    className="flex items-center gap-1"
                  >
                    Kelas
                    <span
                      className={`transform transition-all ease-in-out duration-300 ${
                        isKelasDropdownOpen ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <IoIosArrowDown />
                    </span>
                  </button>

                  {isKelasDropdownOpen && (
                    <Dropdown
                      isDropdownOpen={isKelasDropdownOpen}
                      setIsDropdownOpen={setIsKelasDropdownOpen}
                    />
                  )}
                </li>
              </ul>
            </nav>
          </div>
          <div className="flex gap-4">
            {user ? (
              // Separate dropdown for the avatar when user is logged in
              <div className="relative">
                <button
                  onClick={toggleAvatarDropdown}
                  className="flex items-center"
                >
                  <div className="w-10 h-10 bg-cover rounded-full">
                    <img
                      src="https://i.pinimg.com/736x/5f/91/41/5f91413c8a9e766a5139c6cfe5caa837.jpg" // Placeholder avatar image
                      alt="User Avatar"
                      className="w-full h-full rounded-full"
                    />
                  </div>
                </button>
                {isAvatarDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                      Profile
                    </button>
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      onClick={onLogout}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // Show "Sign In" and "Sign Up" buttons when user is not logged in
              <>
                <Link to="/sign-in">
                  <button className="bg-black text-white rounded-full text-[13px] py-1 px-6 md:px-4 xl:px-7 xl:text-base">
                    Sign In
                  </button>
                </Link>
                <Link to="/sign-up">
                  <button className="border-black text-black border rounded-full text-[13px] py-1 px-6 md:px-4 xl:px-7 xl:text-base hover:bg-black hover:text-white transition duration-200">
                    Sign Up
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
