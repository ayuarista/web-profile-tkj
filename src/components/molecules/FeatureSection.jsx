import React from "react";
import { FaLightbulb } from "react-icons/fa"; 

const FeatureSection = (props) => {
  return (
    <div className="flex flex-col gap-5 transition-all ease-linear duration-200 hover:scale-105 hover:cursor-pointer">
      <div className="flex items-center gap-6  bg-white text-blue-900 p-4 rounded-md shadow-lg">
        <div className="p-3 border border-blue-900 rounded-md">
          <div className="text-lg">
          {props.icons}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-[19px] mb-1">
            {props.title}
          </h3>
          <p className="text-[13px]">
            {props.desc}
          </p>
        </div>
      </div> 
    </div>
  );
};

export default FeatureSection;
