import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

const SortByFilter = ({ onSort }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [sortOption, setSortOption] = useState("Pilih Filter : ");

  const handleSort = (option) => {
    setSortOption(option);
    onSort(option); 
    setShowDropdown(false);
  };

  return (
    <div className="relative w-64 mx-auto">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="border border-gray-200 text-black px-4 py-2 rounded-lg w-full text-left flex items-center justify-between"
      >
        {sortOption}
        <IoIosArrowDown
          className={`ml-2 transform transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`}
        />
      </button>

      {showDropdown && (
        <div className="absolute bg-white border border-gray-300 rounded-lg mt-2 w-full shadow-lg z-10">
          <button
            onClick={() => handleSort("Absen terbesar ke terkecil")}
            className="block w-full text-left px-4 py-2 hover:bg-gray-200"
          >
            Absen terbesar ke terkecil
          </button>
          <button
            onClick={() => handleSort("Absen terkecil ke terbesar")}
            className="block w-full text-left px-4 py-2 hover:bg-gray-200"
          >
            Absen terkecil ke terbesar
          </button>
          <button
            onClick={() => handleSort("Laki - Laki")}
            className="block w-full text-left px-4 py-2 hover:bg-gray-200"
          >
            Gender - Laki-Laki
          </button>
          <button
            onClick={() => handleSort("Perempuan")}
            className="block w-full text-left px-4 py-2 hover:bg-gray-200"
          >
            Gender - Perempuan
          </button>
          <button
            onClick={() => handleSort("Nama (A - Z)")}
            className="block w-full text-left px-4 py-2 hover:bg-gray-200"
          >
            Nama (A-Z)
          </button>
          <button
            onClick={() => handleSort("Nama (Z - A)")}
            className="block w-full text-left px-4 py-2 hover:bg-gray-200"
          >
            Nama (Z-A)
          </button>
        </div>
      )}
    </div>
  );
};

export default SortByFilter;
