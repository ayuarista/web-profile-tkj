import React from 'react';
import ChooseUs from '../organisms/ChooseUs';

const HeroSection = () => {
  return (
    <div className="flex flex-col md:flex-row items-stretch bg-gray-100 mt-8">
      <div className="md:w-1/2">
        <img
           src="https://plus.unsplash.com/premium_photo-1683134033173-f43b86168498?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Server and cables"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="md:w-1/2 p-8 bg-gradient-to-br from-primary to-blue-500 text-white flex flex-col justify-center">
        <h2 className="text-4xl  font-bold mb-4">Prospek Karier Jurusan TKJ</h2>
        <p className="mb-8">
        Ini adalah beberapa peluang yang bisa kamu kejar setelah lulus dari jurusan TKJ nanti.
        </p>
        <ChooseUs/>
      </div>
    </div>
  );
};

export default HeroSection;
