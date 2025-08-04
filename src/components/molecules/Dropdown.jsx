import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";

const Dropdown = ({ isDropdownOpen, setIsDropdownOpen }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleParentClick = (parent) => {
    setActiveDropdown(activeDropdown === parent ? null : parent);
  };

  const classData = {
    "X TKJ": [
      { name: "X TKJ 1", path: "/X-TKJ/X-TKJ1" },
      { name: "X TKJ 2", path: "/X-TKJ/X-TKJ2" },
      { name: "X TKJ 3", path: "/X-TKJ/X-TKJ3" },
    ],
    "XI TKJ": [
      { name: "XI TKJ 1", path: "/XI-TKJ/XI-TKJ1" },
      { name: "XI TKJ 2", path: "/XI-TKJ/XI-TKJ2" },
    ],
    "XII TKJ": [
      { name: "XII TKJ 1", path: "/XII-TKJ/XII-TKJ1" },
      { name: "XII TKJ 2", path: "/XII-TKJ/XII-TKJ2" },
      { name: "XII TKJ 3", path: "/XII-TKJ/XII-TKJ3" },
    ],
  };

  return (
    <li className="relative flex flex-col gap-2">
      {/* <div
        className="flex items-center gap-2 cursor-pointer hover:text-primary transition-all ease-in duration-100"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        Kelas
        <span
          className={`transition-transform duration-300 ease-in-out ${
            isDropdownOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          {" "}
          <IoIosArrowDown />
        </span>
      </div> */}
      {isDropdownOpen && (
        <ul className="absolute top-4 left-0 w-52 bg-white border text-black rounded-lg py-2 z-50 shadow-lg transition-all duration-300 ease-in-out">
          {Object.keys(classData).map((parent) => (
            <li key={parent} className="relative">
              <div
                className="px-4 py-2 hover:bg-gray-100 transition-colors duration-150 cursor-pointer flex justify-between"
                onClick={() => handleParentClick(parent)}
              >
                {parent}
                <span
                  className={`transition-transform duration-300 ease-in-out ${
                    activeDropdown === parent ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <IoIosArrowDown />
                </span>
              </div>
              {activeDropdown === parent && (
                <ul className=" mt-2 bg-[#e9e9e9] border text-primary z-50">
                  {classData[parent].map((subItem) => (
                    <Link to={subItem.path}>
                      <li
                        key={subItem.name}
                        className="px-4 py-2 hover:bg-gray-200"
                      >
                        {subItem.name}
                      </li>
                    </Link>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

export default Dropdown;
