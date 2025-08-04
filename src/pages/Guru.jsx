import React from "react";
import CardGuru from "../components/molecules/CardGuru";
import CardGuruList from "../components/molecules/CardGuruList";
import ModalPopup from "../components/organisms/ModalPopup";
import bg from "../assets/Foto Kelas/tkj.jpg"
const Guru = () => {
  return (
    <div className="pt-16">
      <div
        className="w-full md:min-h-[50vh] min-h-[55vh] lg:min-h-[50vh] xl:min-h-[59vh] bg-cover bg-center text-black bg-blend-multiply bg-black/45 flex justify-center items-center"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      >
        <div className="text-white text-left p-12 max-w-[90%] md:max-w-[80%] lg:max-w-[70%]">
          <h1 className="text-5xl md:text-7xl lg:text-6xl font-bold mt-0">
            Guru Pengajar di TKJ
          </h1>
        </div>
      </div>
      <CardGuruList/>
    </div>
  );
};

export default Guru;
