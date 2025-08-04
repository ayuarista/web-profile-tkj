import React from "react";

const CardCTA = () => {
  return (
    <div className="mt-12">
      <div
        className="w-full md:min-h-[90vh] min-h-[90vh] lg:min-h-[89vh] xl:min-h-[89vh] bg-cover bg-center mx-auto text-white bg-blend-multiply bg-black/60 flex justify-center items-center"
        style={{
          backgroundImage: `url("https://plus.unsplash.com/premium_photo-1726754457459-d2dfa2e3a434?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")`,
        }}
      >
        <div className="text-center">
          <h1 className="text-7xl lg:text-[60px] md:text-8xl xl:text-8xl text-white font-bold mt-0 font-syne">
            Teknik Komputer <br /> dan Jaringan
          </h1>
          <p className="text-xs lg:text-sm xl:text-base md:text-sm text-white max-w-[20rem] lg:max-w-[30rem]  xl:max-w-[33rem] md:max-w-[25rem] mt-4 lg:mt-7 xl:mt-2 mx-auto">
            TKJ merupakan sebuah kejuruan yang mempelajari tentang cara merakit
            komputer, mengenal dan mempelajari komponen hardware.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CardCTA;
