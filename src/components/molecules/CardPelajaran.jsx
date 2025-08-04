import React from "react";

const CardPelajaran = (props) => {
  return (
    <div className="p-5 rounded-md bg-[#eff6ff] hover:bg-primary hover:text-white hover:cursor-pointer text-black  transition-all ease-in-out duration-300 hover:scale-105">
      <div>
        <p className="text-right text-3xl">{props.no}</p>
      </div>
      <div className="mt-8">
        <h1 className="text-left font-semibold text-xl mt-2">{props.title}</h1>
        <p className="max-w-96 text-justify mt-2 mb-4">
          {props.desc}
        </p>
      </div>
    </div>
  );
};

export default CardPelajaran;
