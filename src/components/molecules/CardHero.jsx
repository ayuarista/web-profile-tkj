import React from "react";
import { Link } from "react-router-dom";

const CardHero = (props) => {
  return (
    <div className=" items-center gap-3 mt-10">
      <h1 className="font-semibold text-2xl md:text-[26px] lg:text-[23px] text-birumuda">
        {props.title}
      </h1>
      <p className="text-black text-[14px] max-w-80 mt-3 text-justify">
        {props.desc}
      </p>
      <div className="mt-5 relative group overflow-hidden rounded-lg bg-black/50">
        <img
          src={props.image}
          alt=""
          className="w-full h-[20rem] object-cover transform transition-transform duration-300 group-hover:scale-125 cursor-pointer"
        />
      </div>
    </div>
  );
};

export default CardHero