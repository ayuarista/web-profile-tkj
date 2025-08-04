import React, {useEffect} from "react";
import { MdOutlineClass } from "react-icons/md";
import AOS from "aos";
import "aos/dist/aos.css";
import { SiGoogleclassroom } from "react-icons/si";

const CardGuru = ({ data, onClick }) => {
  useEffect(() => {
    AOS.init({
      duration: 1500,
    });
  }, []);
  return (
    <div className="flex-1 items-center max-w-[25rem] mx-auto border rounded-lg mt-10" data-aos="fade-up">
      <div className="w-full overflow-hidden p-3">
        <img
          className="w-80 h-80 rounded-lg object-cover"
          src={data.image}
          alt={data.nama}
        />
      </div>
      <div className="p-4">
        <div className="text-left">
          <h2 className="text-black font-semibold text-lg -mt-4">
            {data.nama}
          </h2>
          <p className="border-t border-gray-300 mt-2"></p>
          <p className="text-black text-sm mt-2">Mengajar Mapel : </p>
          <div className="flex gap-4">
                  <ul className="flex justify-center items-center gap-5">
                    <div className="flex flex-col text-primary text-[13px] font-medium mt-2">
                      <li>{data.mapel}</li>
                      <li>{data.mapel2}</li>
                    </div>
                  </ul>
                </div>
        </div>
        <div className="flex justify-between text-[13px] text-gray-600 mt-4 font-medium mb-2">
          <p className="flex items-center gap-2">
            <SiGoogleclassroom />
            Klik details untuk info Guru
          </p>
          <p className="border-l border-gray-300"></p>
          <button
            className="px-5 py-1 border border-black hover:text-white hover:border-none hover:bg-primary transition-all duration-300 rounded-full text-[13px]"
            onClick={onClick}
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardGuru;
